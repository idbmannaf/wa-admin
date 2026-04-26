/** Signed Url Download */
export const signedUrlDownload = (fileUrl: string, name: string) => {
  const link = document.createElement("a");
  document.body.appendChild(link);
  link.download = name;
  link.href = fileUrl;
  link.click();
  document.body.removeChild(link);
};
