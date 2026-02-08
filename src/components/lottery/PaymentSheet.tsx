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
import { Check, Wallet, ShieldCheck, Download, Calendar, Clock, Hash, FileText } from "lucide-react"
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
  const [transactionDetails, setTransactionDetails] = useState<{
    id: string;
    date: string;
    time: string;
  } | null>(null);
  
  const { toast } = useToast();

  const handleConfirm = () => {
    if (price >= 100) {
      setStep('otp');
    } else {
      processPayment();
    }
  };

  const processPayment = () => {
    // Simulate payment processing
    setTimeout(() => {
      const now = new Date();
      setTransactionDetails({
        id: `NOK-${Math.floor(Math.random() * 900000 + 100000)}`,
        date: now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        time: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      });
      setStep('success');
    }, 1500);
  };

  const reset = () => {
    setStep('confirm');
    setOtp("");
    setTransactionDetails(null);
    onClose();
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && reset()}>
      <SheetContent side="bottom" className="rounded-t-[2rem] px-6 pb-12 outline-none h-auto max-h-[95vh] overflow-y-auto">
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
                  <p className="font-bold">$124.50</p>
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
                <span className="text-lg font-bold">${price.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center px-1 border-t pt-4">
                <span className="font-bold">Total Deduction:</span>
                <span className="text-xl font-bold text-primary">${price.toFixed(2)}</span>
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
              Enter the 6-digit code sent to your registered mobile number for secure payment of ${price.toFixed(2)}.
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

        {step === 'success' && transactionDetails && (
          <div className="flex flex-col items-center py-4 space-y-6">
            <div className="flex flex-col items-center space-y-2">
              <div className="h-20 w-20 bg-primary rounded-full flex items-center justify-center animate-in zoom-in-50 duration-500 mb-2 shadow-lg shadow-primary/20">
                <Check className="h-10 w-10 text-white stroke-[3px]" />
              </div>
              <h3 className="text-2xl font-bold text-center">Payment Successful</h3>
              <p className="text-muted-foreground text-sm text-center">Your entry for {lotteryTitle} is confirmed!</p>
            </div>
            
            {/* Receipt Card */}
            <div className="w-full bg-white rounded-3xl border-2 border-dashed border-border p-6 space-y-4 shadow-sm relative overflow-hidden">
               <div className="absolute top-0 right-0 -mr-4 -mt-4 h-12 w-12 bg-primary/5 rounded-full" />
               
               <div className="flex items-center gap-2 text-primary font-bold text-sm border-b pb-3 border-border/50">
                 <FileText className="h-4 w-4" />
                 <span>Digital Receipt</span>
               </div>

               <div className="space-y-3">
                 <div className="flex justify-between items-center">
                   <div className="flex items-center gap-2 text-muted-foreground text-xs uppercase font-bold tracking-wider">
                     <Hash className="h-3 w-3" />
                     <span>Transaction ID</span>
                   </div>
                   <span className="font-mono text-sm font-bold">{transactionDetails.id}</span>
                 </div>

                 <div className="flex justify-between items-center">
                   <div className="flex items-center gap-2 text-muted-foreground text-xs uppercase font-bold tracking-wider">
                     <Calendar className="h-3 w-3" />
                     <span>Date</span>
                   </div>
                   <span className="text-sm font-semibold">{transactionDetails.date}</span>
                 </div>

                 <div className="flex justify-between items-center">
                   <div className="flex items-center gap-2 text-muted-foreground text-xs uppercase font-bold tracking-wider">
                     <Clock className="h-3 w-3" />
                     <span>Time</span>
                   </div>
                   <span className="text-sm font-semibold">{transactionDetails.time}</span>
                 </div>

                 <div className="flex justify-between items-center pt-2 border-t border-border/50">
                   <span className="text-muted-foreground text-xs uppercase font-bold tracking-wider">Payment Method</span>
                   <span className="text-sm font-semibold flex items-center gap-1">
                     <Wallet className="h-3 w-3 text-primary" />
                     NOK Wallet
                   </span>
                 </div>

                 <div className="flex justify-between items-center pt-2">
                   <span className="text-foreground font-bold">Amount Paid</span>
                   <span className="text-xl font-black text-primary">${price.toFixed(2)}</span>
                 </div>
               </div>

               <div className="pt-4 border-t border-dashed border-border flex flex-col items-center">
                 <div className="bg-slate-100 h-10 w-full rounded-md flex items-center justify-center opacity-40">
                   {/* Mock Barcode */}
                   <div className="w-4/5 flex justify-around items-end h-6 gap-0.5">
                     {[...Array(30)].map((_, i) => (
                       <div key={i} className="bg-black flex-1" style={{ height: `${Math.random() * 100}%` }} />
                     ))}
                   </div>
                 </div>
                 <p className="text-[10px] text-muted-foreground mt-2 uppercase font-bold tracking-[0.2em]">Verified Transaction</p>
               </div>
            </div>

            <div className="w-full space-y-3">
              <Button 
                variant="outline"
                className="w-full h-12 rounded-xl flex gap-2 font-bold border-primary/20 text-primary"
              >
                <Download className="h-4 w-4" />
                Download Receipt
              </Button>
              <Button 
                onClick={reset}
                className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 font-bold"
              >
                Back to Home
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
