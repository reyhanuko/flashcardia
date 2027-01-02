import { Directory, File, Paths } from 'expo-file-system';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import * as ImagePicker from 'expo-image-picker';
import { usedImages } from '@/db';

const MAX_SIDE = 1280;
const folder = new Directory(Paths.document, 'images');

export const imageUri = (name: string) => new File(folder, name).uri;

/** Lets the person pick an image, shrinks it if needed and keeps a copy. Returns the file name. */
export async function pickImage() {
  const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'] });
  if (result.canceled) return null;
  const { uri, width, height, mimeType } = result.assets[0];
  const context = ImageManipulator.manipulate(uri);
  if (Math.max(width, height) > MAX_SIDE) context.resize(width >= height ? { width: MAX_SIDE } : { height: MAX_SIDE });
  const png = mimeType === 'image/png';
  const saved = await (await context.renderAsync()).saveAsync({ compress: 0.8, format: png ? SaveFormat.PNG : SaveFormat.JPEG });
  folder.create({ idempotent: true, intermediates: true });
  const name = `${Date.now()}.${png ? 'png' : 'jpg'}`;
  await new File(saved.uri).copy(new File(folder, name));
  return name;
}

/** Deletes stored images that no card points to. */
export function removeUnusedImages() {
  if (!folder.exists) return;
  const used = new Set(usedImages());
  for (const item of folder.list()) if (item instanceof File && !used.has(item.name)) item.delete();
}
