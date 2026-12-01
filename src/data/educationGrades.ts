import type { Grade } from "../api/types";

type EducationGrade = {
  grade: Grade;
  label: string;
  fullName: string;
  summary: string;
};

/** General education only; these classifications are not individual results. */
export const EDUCATION_GRADES: Record<Grade, EducationGrade> = {
  0: {
    grade: 0,
    label: "No DR",
    fullName: "No apparent diabetic retinopathy",
    summary: "No visible signs of diabetic retinopathy are found on an eye examination. Regular eye care is still important.",
  },
  1: {
    grade: 1,
    label: "Mild NPDR",
    fullName: "Mild nonproliferative diabetic retinopathy",
    summary: "Small bulges called microaneurysms appear in retinal blood vessels.",
  },
  2: {
    grade: 2,
    label: "Moderate NPDR",
    fullName: "Moderate nonproliferative diabetic retinopathy",
    summary: "More retinal blood vessel changes are present, which can include small areas of bleeding.",
  },
  3: {
    grade: 3,
    label: "Severe NPDR",
    fullName: "Severe nonproliferative diabetic retinopathy",
    summary: "More extensive retinal blood vessel damage is present, with a greater risk of progression.",
  },
  4: {
    grade: 4,
    label: "Proliferative DR",
    fullName: "Proliferative diabetic retinopathy",
    summary: "Abnormal new blood vessels grow and can bleed, threatening vision.",
  },
};
