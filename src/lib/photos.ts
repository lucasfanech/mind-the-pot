import { Directory, File, Paths } from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import { Alert } from 'react-native';

const OPTIONS: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'],
  allowsEditing: true,
  aspect: [4, 3],
  quality: 0.7,
};

/** Copie la photo dans le stockage de l'app : les fichiers du sélecteur sont temporaires. */
function persist(uri: string): string {
  try {
    const dir = new Directory(Paths.document, 'photos');
    if (!dir.exists) dir.create({ idempotent: true, intermediates: true });
    const dest = new File(dir, `${Date.now()}-${Math.random().toString(36).slice(2, 6)}.jpg`);
    new File(uri).copySync(dest);
    if (dest.exists) return dest.uri;
  } catch {
    // On garde l'URI d'origine si la copie échoue.
  }
  return uri;
}

async function launch(source: 'camera' | 'library'): Promise<string | null> {
  if (source === 'camera') {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Appareil photo indisponible', "Autorise l'accès à l'appareil photo dans les réglages Android.");
      return null;
    }
  }
  const res = source === 'camera' ? await ImagePicker.launchCameraAsync(OPTIONS) : await ImagePicker.launchImageLibraryAsync(OPTIONS);
  if (res.canceled || !res.assets?.[0]) return null;
  return persist(res.assets[0].uri);
}

/** Propose appareil photo ou galerie, renvoie l'URI persistée (ou null si annulé). */
export function pickPhoto(title = 'Ajouter une photo'): Promise<string | null> {
  return new Promise((resolve) => {
    Alert.alert(title, undefined, [
      { text: 'Annuler', style: 'cancel', onPress: () => resolve(null) },
      { text: 'Galerie', onPress: () => launch('library').then(resolve, () => resolve(null)) },
      { text: 'Appareil photo', onPress: () => launch('camera').then(resolve, () => resolve(null)) },
    ], { cancelable: true, onDismiss: () => resolve(null) });
  });
}
