
import type { ImageConfig } from "../store/types"

export function validateFileSize(file: File, maxSizeMB: number): boolean {
  const maxSizeBytes = maxSizeMB * 1024 * 1024
  return file.size <= maxSizeBytes
}

export function validateFileFormat(file: File, allowedFormats: string[]): boolean {
  const extension = file.name.split('.').pop()?.toLowerCase()
  return extension ? allowedFormats.includes(extension) : false
}

export function createImagePreview(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => resolve(e.target?.result as string)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export function validateImageDimensions(
  file: File,
  maxWidth?: number,
  maxHeight?: number
): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image()
    const url = URL.createObjectURL(file)
    
    img.onload = () => {
      URL.revokeObjectURL(url)
      const valid = 
        (!maxWidth || img.width <= maxWidth) &&
        (!maxHeight || img.height <= maxHeight)
      resolve(valid)
    }
    
    img.onerror = () => {
      URL.revokeObjectURL(url)
      resolve(false)
    }
    
    img.src = url
  })
}

export function validateAspectRatio(
  file: File,
  targetRatio: number
): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image()
    const url = URL.createObjectURL(file)
    
    img.onload = () => {
      URL.revokeObjectURL(url)
      const ratio = img.width / img.height
      const tolerance = 0.1
      resolve(Math.abs(ratio - targetRatio) < tolerance)
    }
    
    img.onerror = () => {
      URL.revokeObjectURL(url)
      resolve(false)
    }
    
    img.src = url
  })
}

// Валидация изображения по конфигу
export async function validateImage(
  file: File,
  config: ImageConfig
): Promise<string | null> {
  // TODO: Применить все проверки из config
  // - Размер файла
  // - Формат
  // - Размеры (ширина/высота)
  // - Aspect ratio
  // Вернуть сообщение об ошибке или null
  return null
}

// Оптимизация изображения (сжатие)
export function compressImage(
  file: File,
  maxWidth: number = 1920,
  quality: number = 0.8
): Promise<File> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const url = URL.createObjectURL(file)
    
    img.onload = () => {
      URL.revokeObjectURL(url)
      
      const canvas = document.createElement('canvas')
      let width = img.width
      let height = img.height
      
      // Масштабирование если нужно
      if (width > maxWidth) {
        height = (height * maxWidth) / width
        width = maxWidth
      }
      
      canvas.width = width
      canvas.height = height
      
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        reject(new Error('Не удалось создать canvas context'))
        return
      }
      
      ctx.drawImage(img, 0, 0, width, height)
      
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error('Не удалось сжать изображение'))
            return
          }
          resolve(new File([blob], file.name, { type: file.type }))
        },
        file.type,
        quality
      )
    }
    
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Не удалось загрузить изображение'))
    }
    
    img.src = url
  })
}

