export type SimulatedRole = "student" | "teacher";

const VALID_ROLES: SimulatedRole[] = ["student", "teacher"];

function isSimulatedRole(value: string): value is SimulatedRole {
  return VALID_ROLES.includes(value as SimulatedRole);
}

export function getDefaultRole(): SimulatedRole {
  const fromEnv = (process.env.NEXT_PUBLIC_DEFAULT_ROLE || "student").trim().toLowerCase();
  return isSimulatedRole(fromEnv) ? fromEnv : "student";
}

export function resolveSimulatedRole(input?: string | null): SimulatedRole {
  if (!input) {
    return getDefaultRole();
  }

  const normalized = input.trim().toLowerCase();
  return isSimulatedRole(normalized) ? normalized : getDefaultRole();
}

export function isTeacherRole(input?: string | null) {
  return resolveSimulatedRole(input) === "teacher";
}
