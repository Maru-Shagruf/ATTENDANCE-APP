export function toUpperCaseForm(formData) {
  return {
    ...formData,
    course: formData.course.toUpperCase(),
    subject: formData.subject.toUpperCase(),
    semester: formData.semester.toUpperCase(),
    division: formData.division.toUpperCase(),
  };
}
