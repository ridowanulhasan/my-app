import { Suspense } from "react";
import VerifyRequestForm from "./_component/VerifyRequestForm";

export default function VerifyRequestPage() {
    return (
        <Suspense fallback={null}>
            <VerifyRequestForm />
        </Suspense>
    );
}
