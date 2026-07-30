interface EmployeeAvatarProps {
  name: string;
}

export default function EmployeeAvatar({
  name,
}: EmployeeAvatarProps) {
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
        {initials}
      </div>

      <span className="font-medium">{name}</span>
    </div>
  );
}