'use server'

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function addGame(formData) {
  const title = formData.get('title');
  const consoleName = formData.get('console');
  const size = formData.get('size');
  const image = formData.get('image');
  const description = formData.get('description');
  const downloadUrl = formData.get('downloadUrl');

  await prisma.game.create({
    data: {
      title,
      console: consoleName,
      size,
      image,
      description,
      downloadUrl,
    }
  });

  revalidatePath('/');
  revalidatePath('/admin');
}

export async function deleteGame(id) {
  await prisma.game.delete({ where: { id } });
  revalidatePath('/');
  revalidatePath('/admin');
}
