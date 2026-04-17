export function updateDictionary(source, updates) {
   return source.map(item => {
      return { ...item, ...updates };
   });
}

export function hasValue(source, index, value) {
   return source.some(
      (item) => item[index] === value
   );
}