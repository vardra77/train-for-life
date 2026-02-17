export function updateArray(source, updates) {
   return source.map(item => {
    return {...item, ...updates};
   });
}