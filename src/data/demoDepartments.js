// Demo data — municipality departments, loaded from the backend later
export const DEMO_DEPARTMENTS = [
  { id: 'roads', name: 'قسم الطرق والحفريات' },
  { id: 'lighting', name: 'قسم الإنارة' },
  { id: 'cleaning', name: 'قسم النظافة' },
  { id: 'water', name: 'قسم المياه والصرف الصحي' },
  { id: 'parks', name: 'قسم الحدائق' },
  { id: 'building', name: 'قسم الرقابة على البناء' },
]

// Department id → name, e.g. roads → قسم الطرق والحفريات
export const DEPARTMENT_NAMES = Object.fromEntries(DEMO_DEPARTMENTS.map(({ id, name }) => [id, name]))
