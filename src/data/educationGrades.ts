import type { Grade } from "../api/types";

type EducationGrade = {
  grade: Grade;
  label: string;
  fullName: string;
  summary: string;
  retinalChanges: string;
  whyItMatters: string;
};

/** General education only; these classifications are not individual results. */
export const EDUCATION_GRADES: Record<Grade, EducationGrade> = {
  0: {
    grade: 0,
    label: "No DR",
    fullName: "No apparent diabetic retinopathy",
    summary: "No visible signs of diabetic retinopathy are found on an eye examination. Regular eye care is still important.",
    retinalChanges: "The examination does not show the retinal blood vessel changes associated with DR. Other eye conditions may still be present.",
    whyItMatters: "Diabetic retinopathy can develop later. Routine eye examinations remain important even when no DR is found.",
  },
  1: {
    grade: 1,
    label: "Mild NPDR",
    fullName: "Mild nonproliferative diabetic retinopathy",
    summary: "Small bulges called microaneurysms appear in retinal blood vessels.",
    retinalChanges: "Tiny weakened areas in the walls of the retinal blood vessels create small red dots called microaneurysms.",
    whyItMatters: "Early retinal changes often cause no noticeable symptoms. Eye examinations can detect them before vision changes.",
  },
  2: {
    grade: 2,
    label: "Moderate NPDR",
    fullName: "Moderate nonproliferative diabetic retinopathy",
    summary: "More retinal blood vessel changes are present, which can include small areas of bleeding.",
    retinalChanges: "More than just microaneurysms are present. An eye specialist may see small areas of retinal bleeding and other vessel changes.",
    whyItMatters: "Retinal damage can progress and fluid may accumulate in the area responsible for central vision. An eye specialist can assess these changes.",
  },
  3: {
    grade: 3,
    label: "Severe NPDR",
    fullName: "Severe nonproliferative diabetic retinopathy",
    summary: "More extensive retinal blood vessel damage is present, with a greater risk of progression.",
    retinalChanges: "Widespread vessel damage, bleeding, or abnormal vessel patterns may be visible, without the new vessel growth that defines proliferative DR.",
    whyItMatters: "This stage has an increased risk of progressing to proliferative DR. Timely specialist assessment helps guide appropriate care.",
  },
  4: {
    grade: 4,
    label: "Proliferative DR",
    fullName: "Proliferative diabetic retinopathy",
    summary: "Abnormal new blood vessels grow and can bleed, threatening vision.",
    retinalChanges: "New, fragile blood vessels develop in response to poor blood supply. These vessels can bleed into the eye and lead to scarring.",
    whyItMatters: "Bleeding and scar tissue can cause serious vision loss, including retinal detachment. Professional evaluation and treatment can help protect vision.",
  },
};
