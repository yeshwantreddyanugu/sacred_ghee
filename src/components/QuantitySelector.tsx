import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface QuantitySelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (quantity: number) => void;
  productName: string;
  minQuantity: number;
  maxQuantity: number;
  price: number;
}

export const QuantitySelector = ({
  isOpen,
  onClose,
  onConfirm,
  productName,
  minQuantity,
  maxQuantity,
  price,
}: QuantitySelectorProps) => {
  const [quantity, setQuantity] = useState(minQuantity);

  const handleIncrement = () => {
    if (quantity < maxQuantity) {
      setQuantity(quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > minQuantity) {
      setQuantity(quantity - 1);
    }
  };

  const handleConfirm = () => {
    onConfirm(quantity);
    setQuantity(minQuantity);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl text-primary">Select Quantity</DialogTitle>
          <DialogDescription>{productName}</DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="flex items-center justify-center gap-6">
            <Button
              variant="outline"
              size="icon"
              onClick={handleDecrement}
              disabled={quantity <= minQuantity}
              className="h-12 w-12 rounded-full border-2 border-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Minus className="w-5 h-5" />
            </Button>

            <div className="text-center">
              <div className="text-4xl font-bold text-primary">{quantity}</div>
              <div className="text-sm text-muted-foreground">
                Min: {minQuantity} | Max: {maxQuantity}
              </div>
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={handleIncrement}
              disabled={quantity >= maxQuantity}
              className="h-12 w-12 rounded-full border-2 border-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Plus className="w-5 h-5" />
            </Button>
          </div>

          <div className="bg-primary/5 rounded-lg p-4 text-center">
            <div className="text-sm text-muted-foreground mb-1">Total Amount</div>
            <div className="text-3xl font-bold text-primary">
              ₹{(price * quantity).toLocaleString('en-IN')}
            </div>
          </div>

          <Button
            onClick={handleConfirm}
            className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-medium shadow-golden"
          >
            Add to Cart
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
