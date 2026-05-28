import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const GeneralAlert = ({ title = "title", body = "description" }) => {
  return (
    <div>
      <Alert
        variant="destructive"
        className="bg-red-950/20 border-red-900 text-red-400 rounded-lg mt-2"
      >
        <AlertTitle className="text-sm font-semibold tracking-wide mb-1">
          {title}
        </AlertTitle>
        <AlertDescription className="text-xs leading-relaxed text-red-300/90">
          {body}
        </AlertDescription>
      </Alert>
    </div>
  );
};

export default GeneralAlert;
