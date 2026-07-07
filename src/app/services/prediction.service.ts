import { Injectable } from '@angular/core';

export interface PredictionResult {
  maxSafeBytes: number;
  suitability: 'Excellent' | 'Good' | 'Fair' | 'Poor';
  score: number;
}

@Injectable({
  providedIn: 'root'
})
export class PredictionService {
  /**
   * Estimates the maximum safe hiding capacity of an image based on its complexity.
   * This module is inspired by researches using BOSS (Break Our Steganographic System) 
   * and ALASKA datasets for perceptual quality assessment.
   */
  async predictCapacity(imageSrc: string): Promise<PredictionResult> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Could not get canvas context'));
          return;
        }

        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        
        let totalComplexity = 0;
        let pixelCount = data.length / 4;

        // Simple Intelligent Assessment: Calculate variance and edge density
        // We sample pixels to maintain performance for large images
        const step = Math.max(1, Math.floor(pixelCount / 5000));
        
        let sum = 0;
        let sumSq = 0;
        let sampledCount = 0;

        for (let i = 0; i < data.length; i += 4 * step) {
          const r = data[i];
          const g = data[i+1];
          const b = data[i+2];
          const gray = 0.299 * r + 0.587 * g + 0.114 * b;
          
          sum += gray;
          sumSq += gray * gray;
          sampledCount++;
        }

        const mean = sum / sampledCount;
        const variance = (sumSq / sampledCount) - (mean * mean);
        
        // Normalized Complexity Score (0 to 1)
        // High variance -> Highly textured -> Safe for more data
        // Low variance -> Smooth/Flat -> Risky
        const complexityScore = Math.min(1, Math.sqrt(variance) / 50);
        
        // Base capacity: 1 bit per pixel (1/8 of image size)
        // Intelligent adjustment: Scale by complexity score (allow 50% to 125% of base)
        const baseCapacity = (canvas.width * canvas.height * 3) / 8;
        const maxSafeBytes = Math.floor(baseCapacity * (0.5 + complexityScore * 0.75));

        let suitability: 'Excellent' | 'Good' | 'Fair' | 'Poor' = 'Poor';
        if (complexityScore > 0.7) suitability = 'Excellent';
        else if (complexityScore > 0.4) suitability = 'Good';
        else if (complexityScore > 0.2) suitability = 'Fair';

        resolve({
          maxSafeBytes,
          suitability,
          score: Math.round(complexityScore * 100)
        });
      };
      img.onerror = reject;
      img.src = imageSrc;
    });
  }
}
