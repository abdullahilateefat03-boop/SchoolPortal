export const canCreateSubAdmin = (role) => role === "MAIN_ADMIN";

export const canManageStudents = (role) =>
  ["MAIN_ADMIN", "SUB_ADMIN"].includes(role);

export const canManageLecturers = (role) =>
  ["MAIN_ADMIN", "SUB_ADMIN"].includes(role);
