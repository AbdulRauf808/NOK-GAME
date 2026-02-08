"use client"

import { useState } from "react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CheckCircle2, Wallet, ShieldCheck, X } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface PaymentSheetProps {
  isOpen: boolean;
  onClose: () => void;
  lotteryTitle: string;
  price: number;
}

export function PaymentSheet({ isOpen, onClose, lotteryTitle, price }: PaymentSheetProps) {
  const [step, setStep] = useState<'confirm' | 'otp' | 'success'>('confirm');
  const [otp, setOtp] = useState("");
  const { toast } = useToast();

  const handleConfirm = () => {
    // If high value, trigger OTP. Let's say high value is > 1000
    if (price >= 1000) {
      setStep('otp');
    } else {
      processPayment();
    }
  };

  const processPayment = () => {
    // Simulate payment processing
    setTimeout(() => {
      setStep('success');
    }, 1500);
  };

  const reset = () => {
    setStep('confirm');
    setOtp("");
    onClose();
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && reset()}>
      <SheetContent side="bottom" className="rounded-t-[2rem] px-6 pb-12 outline-none h-auto max-h-[90vh] overflow-y-auto">
        <div className="w-12 h-1 bg-border rounded-full mx-auto mb-6" />
        
        {step === 'confirm' && (
          <div className="space-y-6">
            <SheetHeader>
              <SheetTitle className="text-xl font-bold">Confirm Purchase</SheetTitle>
            </SheetHeader>
            
            <div className="bg-secondary p-4 rounded-2xl flex items-center justify-between border border-primary/10">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Wallet className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase font-bold">Wallet Balance</p>
                  <p className="font-bold">Rs. 12,450.00</p>
                </div>
              </div>
              <p className="text-primary font-bold">Available</p>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center px-1">
                <span className="text-muted-foreground">Item:</span>
                <span className="font-semibold">{lotteryTitle} Entry</span>
              </div>
              <div className="flex justify-between items-center px-1">
                <span className="text-muted-foreground">Amount:</span>
                <span className="text-lg font-bold">Rs. {price.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center px-1 border-t pt-4">
                <span className="font-bold">Total Deduction:</span>
                <span className="text-xl font-bold text-primary">Rs. {price.toLocaleString()}</span>
              </div>
            </div>

            <Button 
              onClick={handleConfirm}
              className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 font-bold text-lg"
            >
              Pay Now
            </Button>
            <p className="text-[10px] text-center text-muted-foreground flex items-center justify-center gap-1">
              <ShieldCheck className="h-3 w-3" />
              Secure transaction by NOK Encryption
            </p>
          </div>
        )}

        {step === 'otp' && (
          <div className="space-y-6">
            <SheetHeader>
              <SheetTitle className="text-xl font-bold">High Value Verification</SheetTitle>
            </SheetHeader>
            <p className="text-muted-foreground text-center px-4">
              Enter the 6-digit code sent to your registered mobile number for secure payment of Rs. {price.toLocaleString()}.
            </p>
            
            <div className="flex justify-center">
              <Input 
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="0 0 0 0 0 0" 
                className="text-center text-3xl h-16 tracking-[0.5em] rounded-xl font-mono border-primary/20 focus-visible:ring-primary"
                maxLength={6}
              />
            </div>

            <Button 
              onClick={processPayment}
              disabled={otp.length !== 6}
              className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 font-bold"
            >
              Verify & Pay
            </Button>
            <button className="w-full text-center text-sm text-primary font-semibold">Resend Code</button>
          </div>
        )}

        {step === 'success' && (
          <div className="flex flex-col items-center justify-center py-10 space-y-6">
            <div className="h-24 w-24 bg-green-50 rounded-full flex items-center justify-center animate-in zoom-in-50 duration-500">
              <CheckCircle2 className="h-16 w-16 text-primary" />
            </div>
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-bold">Payment Successful</h3>
              <p className="text-muted-foreground">Your entry for {lotteryTitle} is confirmed!</p>
            </div>
            
            <div className="w-full bg-secondary/50 rounded-2xl p-4 border border-dashed border-primary/20">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Transaction ID:</span>
                <span className="font-mono font-medium">#NOK-829104</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Entry Number:</span>
                <span className="font-bold text-primary">#ENTRY-X902</span>
              </div>
            </div>

            <Button 
              onClick={reset}
              className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 font-bold"
            >
              Back to Home
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}