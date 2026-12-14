import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";
import type { AuthenticationResponse, Inquiry, InquiryStatus, Property, PropertyImage, User } from "@/types";

const API_URL = "/api";
const ACCESS_KEY = "nivasa-access-token";
const REFRESH_KEY = "nivasa-refresh-token";
const rawBaseQuery = fetchBaseQuery({
  baseUrl: API_URL,
  prepareHeaders(headers) {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem(ACCESS_KEY);
      if (token) headers.set("authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

const baseQueryWithRefresh: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (args, api, extra) => {
  let result = await rawBaseQuery(args, api, extra);
  if (result.error?.status === 401 && typeof window !== "undefined") {
    const refreshToken = localStorage.getItem(REFRESH_KEY);
    if (refreshToken) {
      const refreshed = await rawBaseQuery({ url: "/auth/refresh", method: "POST", body: { refreshToken } }, api, extra);
      const auth = unwrap<AuthenticationResponse>(refreshed.data);
      if (auth?.accessToken) {
        localStorage.setItem(ACCESS_KEY, auth.accessToken);
        if (auth.refreshToken) localStorage.setItem(REFRESH_KEY, auth.refreshToken);
        result = await rawBaseQuery(args, api, extra);
      } else {
        localStorage.removeItem(ACCESS_KEY);
        localStorage.removeItem(REFRESH_KEY);
        api.dispatch(apiSlice.util.resetApiState());
      }
    }
  }
  return result;
};

function unwrap<T>(response: unknown): T | undefined {
  if (!response || typeof response !== "object") return undefined;
  const value = response as { data?: T };
  return value.data ?? response as T;
}
function requireData<T>(response: unknown): T {
  const value = unwrap<T>(response);
  if (value === undefined) throw new Error("The API returned an empty response.");
  return value;
}
function unwrapList<T>(response: unknown): T[] {
  const data = unwrap<unknown>(response);
  if (Array.isArray(data)) return data as T[];
  if (!data || typeof data !== "object") return [];
  const record = data as Record<string, unknown>;
  for (const key of ["items", "inquiries", "results", "rows"]) {
    if (Array.isArray(record[key])) return record[key] as T[];
  }
  return [];
}
function normalizeUser(value: unknown): User {
  const user = value && typeof value === "object" ? value as Record<string, unknown> : {};
  const email = typeof user.email === "string" ? user.email : "";
  const name = [user.name, user.fullName, user.username].find((candidate): candidate is string => typeof candidate === "string" && candidate.trim().length > 0)?.trim()
    ?? email.split("@")[0]
    ?? "User";
  return {
    id: typeof user.id === "string" ? user.id : typeof user._id === "string" ? user._id : "",
    name: name || "User",
    email,
    role: user.role === "owner" ? "owner" : "buyer",
    ...(typeof user.phone === "string" ? { phone: user.phone } : {}),
  };
}
function normalizeAuthentication(response: unknown): AuthenticationResponse {
  const auth = requireData<Partial<AuthenticationResponse> & { user?: unknown }>(response);
  return {
    user: normalizeUser(auth.user),
    accessToken: typeof auth.accessToken === "string" ? auth.accessToken : "",
    refreshToken: typeof auth.refreshToken === "string" ? auth.refreshToken : "",
  };
}

function normalizeImageUrl(url: string): string {
  if (/^(https?:|data:|blob:)/i.test(url)) return url;
  const path = url.replace(/^\.\//, "");
  return path.startsWith("uploads/") ? `/${path}` : path;
}

function normalizeProperty(value: (Property & { propertyType?: string; images?: Array<string | { url: string; alt?: string }> }) | undefined): Property {
  const property = value as (Property & { _id?: string; propertyType?: string; image?: string; imageUrl?: string; images?: Array<string | { url?: string; path?: string; src?: string; alt?: string }> }) | undefined;
  if (!property) throw new Error("The API returned an empty property.");
  const owner = property.owner as Partial<Property["owner"]> | undefined;
  const rawImages = Array.isArray(property.images) ? property.images : [property.imageUrl ?? property.image].filter((image): image is string => Boolean(image));
  const images = rawImages.flatMap((image) => {
    const url = typeof image === "string" ? image : image.url ?? image.path ?? image.src;
    return url ? [{ url: normalizeImageUrl(url), alt: typeof image === "string" ? property.title : image.alt ?? property.title }] : [];
  });
  return { ...property, id: property.id || property._id || "", type: (property.type ?? property.propertyType) as Property["type"], images, amenities: property.amenities ?? [], owner: { name: owner?.name || "Property owner", role: owner?.role || "Property owner", phone: owner?.phone || "", email: owner?.email || "" } };
}
function normalizeInquiry(value: Partial<Inquiry>): Inquiry {
  const raw = value as Partial<Inquiry> & { _id?: string; property?: string | { id?: string; _id?: string; title?: string } };
  const property = raw.property;
  return {
    id: value.id ?? raw._id ?? "",
    propertyId: value.propertyId ?? (typeof property === "string" ? property : property?.id ?? property?._id) ?? "",
    propertyTitle: value.propertyTitle ?? (typeof property === "object" ? property?.title : undefined) ?? "Property inquiry",
    name: value.name ?? "Home seeker",
    email: value.email ?? "",
    phone: value.phone ?? "",
    message: value.message ?? "",
    status: value.status === "Contacted" || value.status === "Closed" ? value.status : "New",
    createdAt: value.createdAt ?? "",
  };
}

type ListingPayload = Partial<Property> & { propertyType: string; address: string };
type CreateListingPayload = ListingPayload & { files?: File[] };

function createListingForm(payload: CreateListingPayload): FormData {
  const form = new FormData();
  const { files = [], ...fields } = payload;
  for (const [key, value] of Object.entries(fields)) {
    if (value !== undefined && value !== null && key !== "images" && typeof value !== "object") form.append(key, String(value));
  }
  for (const file of files) form.append("images", file);
  return form;
}

function normalizePropertyList(response: unknown) {
  const data = requireData<Record<string, unknown>>(response);
  const items = Array.isArray(data) ? data : ["items", "properties", "results", "rows"].map((key) => data[key]).find(Array.isArray) ?? [];
  return {
    items: (items as Property[]).map((item) => normalizeProperty(item as Property & { propertyType?: string })),
    pagination: data.pagination as { page: number; pageSize: number; total: number; totalPages: number } | undefined,
    nextCursor: typeof data.nextCursor === "string" ? data.nextCursor : null,
  };
}

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithRefresh,
  tagTypes: ["Auth", "Property", "Inquiry"],
  endpoints: (build) => ({
    register: build.mutation<AuthenticationResponse, { name: string; email: string; phone: string; password: string; role: "buyer" | "owner" }>({
      query: (body) => ({ url: "/auth/register", method: "POST", body }), transformResponse: normalizeAuthentication, invalidatesTags: ["Auth"],
    }),
    login: build.mutation<AuthenticationResponse, { email: string; password: string }>({
      query: (body) => ({ url: "/auth/login", method: "POST", body }), transformResponse: normalizeAuthentication, invalidatesTags: ["Auth"],
    }),
    logout: build.mutation<unknown, { refreshToken: string }>({ query: (body) => ({ url: "/auth/logout", method: "POST", body }), invalidatesTags: ["Auth"] }),
    me: build.query<User, void>({ query: () => "/auth/me", transformResponse: (response: unknown) => normalizeUser(requireData<unknown>(response)), providesTags: ["Auth"] }),
    properties: build.query<{ items: Property[]; pagination?: { page: number; pageSize: number; total: number; totalPages: number }; nextCursor?: string | null }, Record<string, string | number | undefined>>({
      query: (params) => ({ url: "/properties", params }), transformResponse: normalizePropertyList, providesTags: ["Property"],
    }),
    property: build.query<Property, string>({ query: (id) => `/properties/${id}`, transformResponse: (response: unknown) => normalizeProperty(unwrap<Property & { propertyType?: string; images?: Array<string | { url: string; alt?: string }> }>(response)), providesTags: (_r, _e, id) => [{ type: "Property", id }] }),
    similarProperties: build.query<Property[], string>({ query: (id) => `/properties/${id}/similar`, transformResponse: (response: unknown) => (unwrap<Array<Property & { propertyType?: string }>>(response) ?? []).map((item) => normalizeProperty(item)) }),
    createProperty: build.mutation<Property, CreateListingPayload>({ query: (body) => ({ url: "/properties", method: "POST", body: createListingForm(body) }), transformResponse: (response: unknown) => normalizeProperty(unwrap<Property & { propertyType?: string }>(response)), invalidatesTags: ["Property"] }),
    updateProperty: build.mutation<Property, { id: string; body: Partial<ListingPayload> }>({ query: ({ id, body }) => ({ url: `/properties/${id}`, method: "PUT", body }), transformResponse: (response: unknown) => normalizeProperty(unwrap<Property & { propertyType?: string }>(response)), invalidatesTags: (_r, _e, { id }) => ["Property", { type: "Property", id }] }),
    deleteProperty: build.mutation<unknown, string>({ query: (id) => ({ url: `/properties/${id}`, method: "DELETE" }), invalidatesTags: ["Property"] }),
    uploadPropertyImage: build.mutation<PropertyImage, File>({
      query: (files) => { const body = new FormData(); body.append("images", files); return { url: "/uploads", method: "POST", body }; },
      transformResponse: (response: unknown) => {
        const data = requireData<{ images?: Array<string | PropertyImage> } | PropertyImage>(response);
        const image = "images" in data ? data.images?.[0] : data;
        return typeof image === "string" ? { url: image, alt: "Property photo" } : image ?? { url: "", alt: "Property photo" };
      },
    }),
    submitInquiry: build.mutation<Inquiry, { id: string; body: { name: string; email: string; phone: string; message: string } }>({ query: ({ id, body }) => ({ url: `/properties/${id}/inquiries`, method: "POST", body }), transformResponse: (response: unknown) => requireData<Inquiry>(response), invalidatesTags: ["Inquiry"] }),
    ownerInquiries: build.query<Inquiry[], void>({ query: () => "/owner/inquiries", transformResponse: (response: unknown) => unwrapList<Partial<Inquiry>>(response).map(normalizeInquiry), providesTags: ["Inquiry"] }),
    myInquiries: build.query<Inquiry[], void>({ query: () => "/my-inquiries", transformResponse: (response: unknown) => unwrapList<Partial<Inquiry>>(response).map(normalizeInquiry), providesTags: ["Inquiry"] }),
    updateInquiryStatus: build.mutation<Inquiry, { id: string; status: InquiryStatus }>({ query: ({ id, status }) => ({ url: `/owner/inquiries/${id}/status`, method: "PATCH", body: { status } }), transformResponse: (response: unknown) => requireData<Inquiry>(response), invalidatesTags: ["Inquiry"] }),
  }),
});

export const {
  useRegisterMutation, useLoginMutation, useLogoutMutation, useMeQuery,
  usePropertiesQuery, useLazyPropertiesQuery, usePropertyQuery, useSimilarPropertiesQuery,
  useCreatePropertyMutation, useUpdatePropertyMutation, useDeletePropertyMutation, useUploadPropertyImageMutation,
  useSubmitInquiryMutation, useOwnerInquiriesQuery, useMyInquiriesQuery, useUpdateInquiryStatusMutation,
} = apiSlice;
export { ACCESS_KEY, REFRESH_KEY };
