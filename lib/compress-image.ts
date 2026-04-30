"use client";

type CompressImageOptions = {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
  outputType?: "image/jpeg" | "image/webp";
};

const DEFAULT_OPTIONS: Required<CompressImageOptions> = {
  maxWidth: 1000,
  maxHeight: 1000,
  quality: 0.82,
  outputType: "image/jpeg",
};

function loadImageFromFile(file: File) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(image);
    };

    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Nao foi possivel carregar a imagem para compressao."));
    };

    image.src = objectUrl;
  });
}

function getResizedDimensions(
  width: number,
  height: number,
  maxWidth: number,
  maxHeight: number,
) {
  const scale = Math.min(maxWidth / width, maxHeight / height, 1);

  return {
    width: Math.round(width * scale),
    height: Math.round(height * scale),
  };
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  type: string,
  quality: number,
) {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Nao foi possivel gerar a imagem comprimida."));
          return;
        }

        resolve(blob);
      },
      type,
      quality,
    );
  });
}

function getCompressedFileName(file: File, outputType: string) {
  const extension = outputType === "image/webp" ? "webp" : "jpg";
  const baseName = file.name.replace(/\.[^.]+$/, "") || "image";
  return `${baseName}.${extension}`;
}

export async function compressImageFile(
  file: File,
  options: CompressImageOptions = {},
) {
  if (!file.type.startsWith("image/")) {
    return file;
  }

  if (file.type === "image/gif" || file.type === "image/svg+xml") {
    return file;
  }

  const { maxWidth, maxHeight, quality, outputType } = {
    ...DEFAULT_OPTIONS,
    ...options,
  };

  const image = await loadImageFromFile(file);
  const { width, height } = getResizedDimensions(
    image.width,
    image.height,
    maxWidth,
    maxHeight,
  );

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Nao foi possivel preparar a compressao da imagem.");
  }

  context.drawImage(image, 0, 0, width, height);

  const compressedBlob = await canvasToBlob(canvas, outputType, quality);

  if (compressedBlob.size >= file.size) {
    return file;
  }

  return new File([compressedBlob], getCompressedFileName(file, outputType), {
    type: outputType,
    lastModified: Date.now(),
  });
}
