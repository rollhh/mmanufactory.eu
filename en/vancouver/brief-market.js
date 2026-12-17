(() => {
  const form = document.querySelector("[data-vancouver-brief]");
  if (!form) return;

  form.addEventListener("formdata", ({ formData }) => {
    const isWardrobe = form.dataset.vancouverBrief === "wardrobe";
    const field = isWardrobe ? "notes" : "wishes";
    const notes = formData.get(field)?.trim();
    const budget = formData.get("budgetCad")?.trim();
    formData.delete("budgetCad");

    const details = ["[Metro Vancouver]"];
    if (budget) details.push("Budget (CAD): " + budget);
    if (notes) details.push(notes);

    formData.set(field, details.join("\n"));
  });
})();
