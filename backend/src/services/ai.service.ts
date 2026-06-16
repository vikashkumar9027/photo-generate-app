import { generationRepository } from '../repositories/generation.repository';
import { paymentRepository } from '../repositories/payment.repository';

const imageModels = {
  enhance: ['GFPGAN', 'Real-ESRGAN', 'CodeFormer'],
  textToImage: ['SDXL', 'FLUX'],
  imageToImage: ['SDXL', 'FLUX'],
};

export const aiService = {
  async enhanceImage(userId: string, payload: any) {
    const generation = await generationRepository.createImage({
      userId,
      prompt: payload.prompt || 'Photo enhancement request',
      negativePrompt: payload.negativePrompt,
      aspectRatio: payload.aspectRatio || '1:1',
      style: payload.style || 'Realistic',
      model: imageModels.enhance[0],
      status: 'PROCESSING',
      inputUrl: payload.imageUrl,
      creditsUsed: payload.credits || 5,
    });

    return {
      id: generation.id,
      status: generation.status,
      processing: true,
      detail: 'Image enhancement workflow launched',
    };
  },

  async textToImage(userId: string, payload: any) {
    const generation = await generationRepository.createImage({
      userId,
      prompt: payload.prompt,
      negativePrompt: payload.negativePrompt,
      aspectRatio: payload.aspectRatio || '16:9',
      style: payload.style || 'Cinematic',
      model: imageModels.textToImage[0],
      status: 'PROCESSING',
      creditsUsed: payload.credits || 8,
    });

    return { id: generation.id, status: generation.status, message: 'Text to image generation created' };
  },

  async imageToImage(userId: string, payload: any) {
    const generation = await generationRepository.createImage({
      userId,
      prompt: payload.prompt,
      negativePrompt: payload.negativePrompt,
      aspectRatio: payload.aspectRatio || '4:5',
      style: payload.style || 'Anime',
      model: imageModels.imageToImage[0],
      status: 'PROCESSING',
      inputUrl: payload.imageUrl,
      creditsUsed: payload.credits || 10,
    });

    return { id: generation.id, status: generation.status, message: 'Image to image workflow started' };
  },

  async inpaint(userId: string, payload: any) {
    const generation = await generationRepository.createImage({
      userId,
      prompt: payload.prompt,
      negativePrompt: payload.negativePrompt,
      aspectRatio: payload.aspectRatio || '1:1',
      style: payload.style || 'Realistic',
      model: imageModels.textToImage[0],
      status: 'PROCESSING',
      inputUrl: payload.imageUrl,
      creditsUsed: payload.credits || 6,
      metadata: { mode: 'inpainting', maskUrl: payload.maskUrl },
    });

    return { id: generation.id, status: generation.status, message: 'Inpainting started' };
  },

  async textToVideo(userId: string, payload: any) {
    const generation = await generationRepository.createVideo({
      userId,
      prompt: payload.prompt,
      duration: payload.duration || 10,
      aspectRatio: payload.aspectRatio || '16:9',
      style: payload.style || 'Cinematic',
      status: 'PROCESSING',
      creditsUsed: payload.credits || 20,
    });

    return { id: generation.id, status: generation.status, message: 'Text to video generation started' };
  },

  async imageToVideo(userId: string, payload: any) {
    const generation = await generationRepository.createVideo({
      userId,
      prompt: payload.prompt || 'Generate motion from image',
      duration: payload.duration || 8,
      aspectRatio: payload.aspectRatio || '16:9',
      style: payload.style || 'Motion',
      status: 'PROCESSING',
      inputUrl: payload.imageUrl,
      creditsUsed: payload.credits || 18,
    });

    return { id: generation.id, status: generation.status, message: 'Image to video workflow started' };
  },
};
