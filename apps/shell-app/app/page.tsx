import Button from "@ultra-app/ui";

export default function Shell() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <h1 className="text-4xl font-bold">Shell App</h1>
      <Button appName="Shell App" />
    </div>
  );
}
