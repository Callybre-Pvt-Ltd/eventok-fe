/** Takes the chosen files and empties the input, so the same file can be chosen again. */
export function readPickedFiles(input: HTMLInputElement): File[] {
  const files = Array.from(input.files ?? []);
  input.value = '';
  return files;
}
