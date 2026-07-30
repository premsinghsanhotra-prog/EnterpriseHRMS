import { Button } from "@/components/ui/button";

export default function EmployeePagination() {
  return (
    <div className="mt-6 flex items-center justify-between">
      <p className="text-sm text-muted-foreground">
        Showing 1–2 of 2 employees
      </p>

      <div className="flex gap-2">
        <Button variant="outline" size="sm">
          Previous
        </Button>

        <Button size="sm">1</Button>

        <Button variant="outline" size="sm">
          Next
        </Button>
      </div>
    </div>
  );
}