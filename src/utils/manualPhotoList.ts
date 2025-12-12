/**
 * FALLBACK: Lista manual de fotos
 * 
 * Use este arquivo APENAS se import.meta.glob não funcionar.
 * 
 * INSTRUÇÕES:
 * 1. Adicione suas fotos em src/fotos/
 * 2. Liste os nomes dos arquivos abaixo
 * 3. Importe este arquivo em main.tsx
 * 
 * EXEMPLO DE USO EM main.tsx:
 * 
 * import { manualPhotoList } from './utils/manualPhotoList';
 * import { loadAllImages } from './utils/imageLoader';
 * 
 * // Em vez de usar import.meta.glob, use:
 * loadAllImages(manualPhotoList).then((result) => {
 *   console.log(`📸 ${result.total} photos loaded`);
 * });
 */

// ============================================
// ADICIONE SUAS FOTOS AQUI
// ============================================
// Formato: import nomeDaVariavel from './fotos/nome-do-arquivo.jpg';

// Exemplo:
// import foto1 from './fotos/foto001.jpg';
// import foto2 from './fotos/foto002.jpg';
// import foto3 from './fotos/foto003.jpg';
// ... adicione todas as suas fotos

// ============================================
// DEPOIS CRIE O ARRAY
// ============================================

export const manualPhotoList: string[] = [
  // Descomente e adicione suas fotos importadas:
  // foto1,
  // foto2,
  // foto3,
  // ... todas as fotos
];

// ============================================
// EXEMPLO COMPLETO
// ============================================
/*
import foto1 from '../fotos/catequese_2024_001.jpg';
import foto2 from '../fotos/catequese_2024_002.jpg';
import foto3 from '../fotos/catequese_2024_003.jpg';
import foto4 from '../fotos/catequese_2024_004.jpg';
import foto5 from '../fotos/catequese_2024_005.jpg';

export const manualPhotoList: string[] = [
  foto1,
  foto2,
  foto3,
  foto4,
  foto5,
];
*/

// ============================================
// SCRIPT AUXILIAR (OPCIONAL)
// ============================================
// Para gerar automaticamente a lista de imports:
// 
// Windows PowerShell:
// Get-ChildItem src/fotos -Filter *.jpg | ForEach-Object { Write-Output "import $($_.BaseName.Replace('-','_')) from '../fotos/$($_.Name)';" }
//
// Linux/Mac:
// ls src/fotos/*.jpg | xargs -I {} basename {} | awk '{gsub(/-/,"_",$0); gsub(/\..*/,"",$0); print "import " $0 " from '\''../fotos/" $0 ".jpg'\'';"}'
