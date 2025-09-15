function slugify(title) {
  const lowTitel = title.toLowerCase();
  const slag = lowTitel.split(" ");
  return slag.join("-");
}
console.log(slugify("Arrays for beginners"))