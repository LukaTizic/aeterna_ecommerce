"use client";

import { useTransition } from "react";
import { createOrder } from "@/lib/actions/order.actions";
import { Check, Loader } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

const PlaceOrderForm = () => {
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    startTransition(async () => {
      const res = await createOrder();

      if (!res.success) {
        toast({ variant: "destructive", description: res.message });
      }

      if (res.redirectTo) {
        router.push(res.redirectTo);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="w-full ">
      <Button disabled={isPending} className="w-full">
        Place Order
        {isPending ? (
          <Loader className="w-4 h-4 animate-spin" />
        ) : (
          <Check className="w-4 h-4" />
        )}
      </Button>
    </form>
  );
};

export default PlaceOrderForm;
