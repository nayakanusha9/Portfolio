import fs from "fs";
import path from "path";

const IMAGE_PATTERN = /\.(png|jpe?g|webp|gif|svg)$/i;

export type ProjectGalleryImage = {
  src: string;
  alt: string;
  caption: string;
};

function formatCaption(filename: string): string {
  return filename
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function collectImagesFromDirectory(
  directory: string,
  publicPath: string,
  projectTitle: string,
  seenCaptions: Set<string>
): ProjectGalleryImage[] {
  if (!fs.existsSync(directory)) {
    return [];
  }

  const entries = fs.readdirSync(directory, { withFileTypes: true });
  const images: ProjectGalleryImage[] = [];

  for (const entry of entries) {
    const entryPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      images.push(
        ...collectImagesFromDirectory(entryPath, `${publicPath}/${entry.name}`, projectTitle, seenCaptions)
      );
      continue;
    }

    if (!IMAGE_PATTERN.test(entry.name)) {
      continue;
    }

    const caption = formatCaption(entry.name);
    if (seenCaptions.has(caption)) {
      continue;
    }

    seenCaptions.add(caption);
    images.push({
      src: `/${publicPath}/${entry.name}`.replace(/\\/g, "/"),
      alt: `${projectTitle} — ${caption}`,
      caption,
    });
  }

  return images;
}

export function getProjectGalleryImages(
  galleryFolder: string,
  projectTitle: string
): ProjectGalleryImage[] {
  const normalizedFolder = galleryFolder.replace(/^\//, "");
  const directory = path.join(process.cwd(), "public", normalizedFolder);
  const seenCaptions = new Set<string>();

  return collectImagesFromDirectory(directory, normalizedFolder, projectTitle, seenCaptions).sort(
    (a, b) => a.caption.localeCompare(b.caption)
  );
}

/** @deprecated Use getProjectGalleryImages */
export type ProjectOutputImage = ProjectGalleryImage;

/** @deprecated Use getProjectGalleryImages */
export function getProjectOutputImages(
  outputFolder: string,
  projectTitle: string
): ProjectGalleryImage[] {
  return getProjectGalleryImages(outputFolder, projectTitle);
}
