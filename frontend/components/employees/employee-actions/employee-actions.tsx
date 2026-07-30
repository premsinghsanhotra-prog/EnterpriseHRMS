import { Button } from "@/components/ui/button";

export default function EmployeeActions() {
  return (
    <div className="flex gap-2 justify-end">
      <Button variant="outline" size="sm">
        View
      </Button>

      <Button variant="outline" size="sm">
        Edit
      </Button>

      <Button variant="destructive" size="sm">
        Delete
      </Button>
    </div>
  );
}