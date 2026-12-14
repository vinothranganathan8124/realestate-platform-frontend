"use client";

import Link from "next/link";
import { useState, type ChangeEvent } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ArrowLeft, CheckCircle2, ImagePlus, Save } from "lucide-react";
import type { Property, PropertyImage, PropertyKind } from "@/types";
import { useCreatePropertyMutation, useUpdatePropertyMutation, useUploadPropertyImageMutation } from "@/lib/api";


type PropertyFormValues = {
  title: string;
  price: string;
  transaction: "buy" | "rent";
  type: string;
  city: string;
  locality: string;
  bedrooms: string;
  bathrooms: string;
  area: string;
  furnishing: string;
  description: string;
};

const propertySchema = z.object({
  title: z.string().min(5, "Use at least 5 characters for the title."),
  price: z.string().min(1, "Add a price."),
  transaction: z.enum(["buy", "rent"]),
  type: z.string().min(1, "Choose a property type."),
  city: z.string().min(2, "Add a city."),
  locality: z.string().min(2, "Add a locality."),
  bedrooms: z.string().min(1, "Add the bedroom count."),
  bathrooms: z.string().min(1, "Add the bathroom count."),
  area: z.string().min(1, "Add the area."),
  furnishing: z.string().min(1, "Choose a furnishing status."),
  description: z.string().min(20, "Add a little more about the property."),
});

const emptyValues: PropertyFormValues = {
  title: "", price: "", transaction: "buy", type: "apartment", city: "", locality: "",
  bedrooms: "", bathrooms: "", area: "", furnishing: "unfurnished", description: "",
};

export function PropertyForm({ property }: { property?: Property }) {
  const [saved, setSaved] = useState(false);
  const [images, setImages] = useState<PropertyImage[]>(property?.images ?? []);
  const [pendingFiles, setPendingFiles] = useState<Array<{ file: File; url: string }>>([]);
  const [currentTitle, setCurrentTitle] = useState(property?.title ?? "");
  const [imageError, setImageError] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [validationError, setValidationError] = useState("");
  const [createProperty] = useCreatePropertyMutation();
  const [updateProperty] = useUpdatePropertyMutation();
  const [uploadPropertyImage] = useUploadPropertyImageMutation();
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<PropertyFormValues>({
    defaultValues: property ? {
      title: property.title,
      price: String(property.price),
      transaction: property.transaction,
      type: property.type,
      city: property.city,
      locality: property.locality,
      bedrooms: String(property.bedrooms),
      bathrooms: String(property.bathrooms),
      area: String(property.area),
      furnishing: property.furnishing.toLowerCase().replaceAll(" ", "-"),
      description: property.description,
    } : emptyValues,
  });

  const onSubmit = handleSubmit(async (values) => {
    setValidationError("");
    setSaveError("");
    const result = propertySchema.safeParse(values);
    if (!result.success) {
      let firstInvalidField: string | undefined;
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string" && field in values) {
          firstInvalidField ??= field;
          setError(field as keyof PropertyFormValues, { message: issue.message });
        }
      }
      setValidationError("Please check the highlighted fields above.");
      if (firstInvalidField) {
        window.requestAnimationFrame(() => {
          const input = document.querySelector<HTMLElement>(`[name="${firstInvalidField}"]`);
          input?.scrollIntoView({ behavior: "smooth", block: "center" });
          input?.focus({ preventScroll: true });
        });
      }
      return;
    }
    const nextProperty = {
      title: values.title,
      price: Number(values.price.replaceAll(",", "")) || 0,
      transaction: values.transaction,
      propertyType: values.type as PropertyKind,
      city: values.city,
      locality: values.locality,
      address: property?.address ?? `${values.locality}, ${values.city}`,
      bedrooms: Number(values.bedrooms) || 0,
      bathrooms: Number(values.bathrooms) || 0,
      area: Number(values.area) || 0,
      furnishing: values.furnishing.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" "),
      description: values.description,
      images,
    };
    try {
      if (property) await updateProperty({ id: property.id, body: nextProperty }).unwrap();
      else await createProperty({ ...nextProperty, files: pendingFiles.map(({ file }) => file) }).unwrap();
    } catch (error) {
      const message = error && typeof error === "object" && "data" in error ? (error as { data?: { message?: unknown } }).data?.message : undefined;
      setSaveError(typeof message === "string" ? message : "Could not save this listing. Please try again.");
      return;
    }
    setSaved(true);
  });

  async function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    setImageError("");
    if (!files.length) return;
    if (images.length + files.length > 4) { setImageError("Choose up to 4 photos in total."); return; }
    if (files.some((file) => !["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 4 * 1024 * 1024)) {
      setImageError("Choose JPEG, PNG, or WebP photos smaller than 4 MB each.");
      return;
    }
    if (!property) {
      const queued = files.map((file) => ({ file, url: URL.createObjectURL(file) }));
      setPendingFiles((current) => [...current, ...queued]);
      setImages((current) => [...current, ...queued.map(({ file, url }) => ({ url, alt: file.name || currentTitle || "Property photo" }))]);
      return;
    }
    setIsUploading(true);
    try {
      for (const file of files) {
        const uploaded = await uploadPropertyImage(file).unwrap();
        setImages((current) => [...current, { ...uploaded, alt: (file.name || currentTitle || "Property photo").slice(0, 200) }]);
      }
    } catch (error) {
      const message = error && typeof error === "object" && "data" in error ? (error as { data?: { message?: unknown } }).data?.message : undefined;
      setImageError(typeof message === "string" ? message : "Could not upload the photo. Please try again.");
    } finally {
      setIsUploading(false);
    }
  }


  if (saved) {
    return <div className="form-saved" role="status"><CheckCircle2 size={28} /><strong>{property ? "Changes saved." : "Property saved."}</strong><span>Your listing has been saved.</span><Link className="button button-dark" href="/dashboard/properties">Back to properties</Link></div>;
  }

  return (
    <form className="property-form" onSubmit={onSubmit} noValidate>
      <div className="form-heading-row"><div><p className="dashboard-kicker">PROPERTY DETAILS</p><h2>Tell us about the place</h2></div><Link href="/dashboard/properties" className="back-link"><ArrowLeft size={15} /> Back</Link></div>
      <div className="property-form-grid">
        <label className="form-wide">Listing title<input {...register("title", { onChange: (event) => setCurrentTitle(event.target.value) })} placeholder="A bright home in a lovely neighbourhood" />{errors.title && <small className="field-error">{errors.title.message}</small>}</label>
        <label>Listing type<select {...register("transaction")}><option value="buy">For sale</option><option value="rent">For rent</option></select></label>
        <label>Property type<select {...register("type")}><option value="apartment">Apartment</option><option value="house">Independent house</option><option value="villa">Villa</option><option value="plot">Plot</option></select>{errors.type && <small className="field-error">{errors.type.message}</small>}</label>
        <label>Price (₹)<input {...register("price")} inputMode="numeric" placeholder="18500000" />{errors.price && <small className="field-error">{errors.price.message}</small>}</label>
        <label>Furnishing<select {...register("furnishing")}><option value="unfurnished">Unfurnished</option><option value="semi-furnished">Semi-furnished</option><option value="fully-furnished">Fully furnished</option></select></label>
        <label>City<input {...register("city")} placeholder="Bengaluru" />{errors.city && <small className="field-error">{errors.city.message}</small>}</label>
        <label>Locality<input {...register("locality")} placeholder="Indiranagar" />{errors.locality && <small className="field-error">{errors.locality.message}</small>}</label>
        <label>Bedrooms<input {...register("bedrooms")} inputMode="numeric" placeholder="3" />{errors.bedrooms && <small className="field-error">{errors.bedrooms.message}</small>}</label>
        <label>Bathrooms<input {...register("bathrooms")} inputMode="numeric" placeholder="2" />{errors.bathrooms && <small className="field-error">{errors.bathrooms.message}</small>}</label>
        <label>Area (sq. ft.)<input {...register("area")} inputMode="numeric" placeholder="1400" />{errors.area && <small className="field-error">{errors.area.message}</small>}</label>
        <label className="form-wide">Description<textarea {...register("description")} placeholder="What makes this home special?" rows={5} />{errors.description && <small className="field-error">{errors.description.message}</small>}</label>
        <div className="form-wide upload-box"><ImagePlus size={21} /><strong>Property photos</strong><span>Upload up to 4 JPEG, PNG, or WebP images (4 MB each).</span><input accept="image/jpeg,image/png,image/webp" aria-label="Upload property photos" disabled={isUploading || images.length >= 4} multiple onChange={handleImageChange} type="file" />{isUploading && <small>Uploading photos…</small>}{imageError && <small className="field-error">{imageError}</small>}{images.length > 0 && <div className="upload-previews">{images.map((image) => <div key={image.url}><span aria-label={image.alt} role="img" style={{ backgroundImage: `url('${image.url}')` }} /><button aria-label={`Remove ${image.alt}`} onClick={() => { setImages((current) => current.filter((item) => item.url !== image.url)); setPendingFiles((current) => { const removed = current.find((entry) => entry.url === image.url); if (removed) URL.revokeObjectURL(removed.url); return current.filter((entry) => entry.url !== image.url); }); }} type="button">×</button></div>)}</div>}</div>
      </div>
      {saveError && <p className="form-error" role="alert">{saveError}</p>}
      {validationError && <p className="form-error" role="alert">{validationError}</p>}
      <div className="property-form-actions"><span className="demo-note">Your listing is saved to your account.</span><button className="button button-dark" disabled={isSubmitting || isUploading} type="submit"><Save size={15} />{isSubmitting ? "Saving…" : property ? "Save changes" : "Save property"}</button></div>
    </form>
  );
}
