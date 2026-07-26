const IMGBB_KEY = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

/**
 * Uploads an image file to imgBB and returns its public URL.
 * Used for profile pictures at registration and campaign cover images.
 */
export async function uploadToImgbb(file) {
  if (!IMGBB_KEY) {
    throw new Error("Image upload is not configured (missing NEXT_PUBLIC_IMGBB_API_KEY)");
  }
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_KEY}`, {
    method: "POST",
    body: formData,
  });

  const data = await res.json();
  if (!data.success) {
    throw new Error(data?.error?.message || "Image upload failed");
  }
  return data.data.url;
}
