import { useState, useCallback } from "react";
import { Header } from "@/components/layout/Header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { 
  Receipt, 
  Upload, 
  CalendarIcon, 
  FileText, 
  Check, 
  Clock, 
  XCircle,
  Eye,
  Paperclip,
  Sparkles,
  Download,
  Trash2
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

interface ReceiptRecord {
  id: string;
  receiptNumber: string;
  orderNumber: string;
  date: Date;
  amount?: string;
  vendor?: string;
  status: "pending" | "processing" | "closed" | "rejected";
  closedBy?: string;
  closedDate?: Date;
  attachments: string[];
  notes?: string;
  submittedBy: string;
  submittedDate: Date;
}

const mockReceipts: ReceiptRecord[] = [
  {
    id: "1",
    receiptNumber: "RCP-2024-001",
    orderNumber: "ORD-45678",
    date: new Date(2024, 10, 15),
    amount: "KES 45,000",
    vendor: "Safaricom PLC",
    status: "closed",
    closedBy: "Naomi Cherono",
    closedDate: new Date(2024, 10, 16),
    attachments: ["receipt_001.pdf"],
    notes: "Monthly service subscription",
    submittedBy: "Naomi Cherono",
    submittedDate: new Date(2024, 10, 15),
  },
  {
    id: "2",
    receiptNumber: "RCP-2024-002",
    orderNumber: "ORD-45679",
    date: new Date(2024, 10, 18),
    amount: "KES 12,500",
    vendor: "Tech Solutions Ltd",
    status: "processing",
    attachments: ["receipt_002.jpg", "invoice_002.pdf"],
    notes: "Hardware replacement",
    submittedBy: "Peter Ochieng",
    submittedDate: new Date(2024, 10, 18),
  },
  {
    id: "3",
    receiptNumber: "RCP-2024-003",
    orderNumber: "ORD-45680",
    date: new Date(2024, 10, 20),
    amount: "KES 8,200",
    vendor: "Office Supplies Co",
    status: "pending",
    attachments: [],
    submittedBy: "Mary Njeri",
    submittedDate: new Date(2024, 10, 20),
  },
  {
    id: "4",
    receiptNumber: "RCP-2024-004",
    orderNumber: "ORD-45681",
    date: new Date(2024, 10, 22),
    amount: "KES 3,500",
    vendor: "Catering Services",
    status: "rejected",
    closedBy: "Ann Kerubo",
    closedDate: new Date(2024, 10, 23),
    attachments: ["receipt_004.png"],
    notes: "Duplicate submission",
    submittedBy: "James Mwangi",
    submittedDate: new Date(2024, 10, 22),
  },
];

const Receipts = () => {
  const { toast } = useToast();
  const [receipts, setReceipts] = useState<ReceiptRecord[]>(mockReceipts);
  const [selectedReceipt, setSelectedReceipt] = useState<ReceiptRecord | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  
  // Form state
  const [receiptNumber, setReceiptNumber] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [receiptDate, setReceiptDate] = useState<Date>();
  const [amount, setAmount] = useState("");
  const [vendor, setVendor] = useState("");
  const [notes, setNotes] = useState("");
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  
  // Drag and drop state
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const simulateOCR = useCallback(() => {
    setIsProcessing(true);
    // Simulate OCR processing delay
    setTimeout(() => {
      setReceiptNumber(`577585778`);
      setOrderNumber(`1-553241387474 B`);
      setReceiptDate(new Date());
      setAmount(`KES 2999`);
      setVendor("Peter Kariuki");
      setIsProcessing(false);
      toast({
        title: "Receipt Scanned Successfully!",
        description: "Details have been auto-populated from the uploaded receipt.",
      });
    }, 2000);
  }, [toast]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      setAttachedFiles(prev => [...prev, ...files]);
      simulateOCR();
    }
  }, [simulateOCR]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setAttachedFiles(prev => [...prev, ...Array.from(files)]);
      simulateOCR();
    }
  };

  const handleSubmit = () => {
    if (!receiptNumber || !orderNumber || !receiptDate) {
      toast({
        title: "Missing Required Fields",
        description: "Please fill in Receipt Number, Order Number, and Date.",
        variant: "destructive",
      });
      return;
    }

    const newReceipt: ReceiptRecord = {
      id: String(receipts.length + 1),
      receiptNumber,
      orderNumber,
      date: receiptDate,
      amount: amount || undefined,
      vendor: vendor || undefined,
      status: "pending",
      attachments: attachedFiles.map(f => f.name),
      notes: notes || undefined,
      submittedBy: "Current User",
      submittedDate: new Date(),
    };

    setReceipts([newReceipt, ...receipts]);
    
    // Reset form
    setReceiptNumber("");
    setOrderNumber("");
    setReceiptDate(undefined);
    setAmount("");
    setVendor("");
    setNotes("");
    setAttachedFiles([]);

    toast({
      title: "Receipt Submitted!",
      description: `Receipt ${newReceipt.receiptNumber} has been submitted for processing.`,
    });
  };

  const removeFile = (index: number) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const getStatusBadge = (status: ReceiptRecord["status"]) => {
    const styles = {
      pending: "bg-warning/10 text-warning border-warning/20",
      processing: "bg-info/10 text-info border-info/20",
      closed: "bg-success/10 text-success border-success/20",
      rejected: "bg-destructive/10 text-destructive border-destructive/20",
    };
    const icons = {
      pending: <Clock className="h-3 w-3 mr-1" />,
      processing: <Sparkles className="h-3 w-3 mr-1 animate-pulse" />,
      closed: <Check className="h-3 w-3 mr-1" />,
      rejected: <XCircle className="h-3 w-3 mr-1" />,
    };
    return (
      <Badge variant="outline" className={cn("flex items-center", styles[status])}>
        {icons[status]}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  return (
    <div className="min-h-screen bg-background flex">
     
      <div className="flex-1 flex flex-col">
    
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Page Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
                  <Receipt className="h-8 w-8 text-primary" />
                  Receipts Management
                </h1>
                <p className="text-muted-foreground mt-1">
                  Submit, track, and manage receipts efficiently
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                  {receipts.filter(r => r.status === "closed").length} Closed
                </Badge>
                <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">
                  {receipts.filter(r => r.status === "pending").length} Pending
                </Badge>
              </div>
            </div>

            {/* Form and Upload Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Upload Zone */}
              <Card className="border-2 border-dashed hover:border-primary/50 transition-colors">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    Smart Upload
                  </CardTitle>
                  <CardDescription>
                    Drop a receipt image and we'll auto-fill the details
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={cn(
                      "relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300",
                      isDragging 
                        ? "border-primary bg-primary/5 scale-[1.02]" 
                        : "border-muted-foreground/20 hover:border-primary/40",
                      isProcessing && "pointer-events-none"
                    )}
                  >
                    {isProcessing ? (
                      <div className="space-y-4">
                        <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center animate-pulse">
                          <Sparkles className="h-8 w-8 text-primary animate-spin" />
                        </div>
                        <p className="text-primary font-medium">Scanning receipt...</p>
                        <p className="text-sm text-muted-foreground">Extracting details using AI</p>
                      </div>
                    ) : (
                      <>
                        <Upload className={cn(
                          "h-12 w-12 mx-auto mb-4 transition-colors",
                          isDragging ? "text-primary" : "text-muted-foreground"
                        )} />
                        <p className="text-lg font-medium mb-2">
                          {isDragging ? "Drop your receipt here!" : "Drag & drop receipt"}
                        </p>
                        <p className="text-sm text-muted-foreground mb-4">
                          Supports JPG, PNG, PDF files
                        </p>
                        <label className="cursor-pointer">
                          <Input
                            type="file"
                            className="hidden"
                            accept="image/*,.pdf"
                            onChange={handleFileUpload}
                            multiple
                          />
                          <Button variant="outline" className="pointer-events-none">
                            <Upload className="h-4 w-4 mr-2" />
                            Browse Files
                          </Button>
                        </label>
                      </>
                    )}
                  </div>

                  {/* Attached Files */}
                  {attachedFiles.length > 0 && (
                    <div className="mt-4 space-y-2">
                      <Label className="text-sm font-medium">Attached Files</Label>
                      {attachedFiles.map((file, index) => (
                        <div 
                          key={index}
                          className="flex items-center justify-between p-2 bg-muted/50 rounded-lg"
                        >
                          <div className="flex items-center gap-2">
                            <Paperclip className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm truncate max-w-[200px]">{file.name}</span>
                            <span className="text-xs text-muted-foreground">
                              ({(file.size / 1024).toFixed(1)} KB)
                            </span>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => removeFile(index)}
                            className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
 
              {/* Manual Form */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    Receipt Details
                  </CardTitle>
                  <CardDescription>
                    Enter receipt information manually or edit auto-filled data
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="receiptNumber">Receipt Number *</Label>
                      <Input
                        id="receiptNumber"
                        placeholder="RCP-2024-XXX"
                        value={receiptNumber}
                        onChange={(e) => setReceiptNumber(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="orderNumber">Order Number *</Label>
                      <Input
                        id="orderNumber"
                        placeholder="ORD-XXXXX"
                        value={orderNumber}
                        onChange={(e) => setOrderNumber(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Date *</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !receiptDate && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {receiptDate ? format(receiptDate, "PPP") : "Select date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={receiptDate}
                            onSelect={setReceiptDate}
                            initialFocus
                            className="pointer-events-auto"
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="amount">Amount</Label>
                      <Input
                        id="amount"
                        placeholder="KES 0.00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="vendor">Vendor</Label>
                    <Input
                      id="vendor"
                      placeholder="Vendor name"
                      value={vendor}
                      onChange={(e) => setVendor(e.target.value)}
                    />
                  </div>

                  {/* <div className="space-y-2">
                    <Label htmlFor="notes">Notes</Label>
                    <Textarea
                      id="notes"
                      placeholder="Additional notes about this receipt..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={3}
                    />
                  </div> */}

                  <Button onClick={handleSubmit} className="w-full" size="lg">
                    <Receipt className="h-4 w-4 mr-2" />
                    Submit Receipt
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Records Table */}
            <Card>
              <CardHeader>
                <CardTitle>Receipt Records</CardTitle>
                <CardDescription>
                  All submitted receipts and their processing status
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg border overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead>Receipt #</TableHead>
                        <TableHead>Order #</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Vendor</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Closed By</TableHead>
                        <TableHead>Attachments</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {receipts.map((receipt) => (
                        <TableRow 
                          key={receipt.id}
                          className="hover:bg-muted/30 transition-colors cursor-pointer"
                          onClick={() => {
                            setSelectedReceipt(receipt);
                            setIsDetailOpen(true);
                          }}
                        >
                          <TableCell className="font-medium text-primary">
                            {receipt.receiptNumber}
                          </TableCell>
                          <TableCell>{receipt.orderNumber}</TableCell>
                          <TableCell>{format(receipt.date, "MMM dd, yyyy")}</TableCell>
                          <TableCell>{receipt.vendor || "-"}</TableCell>
                          <TableCell className="font-medium">{receipt.amount || "-"}</TableCell>
                          <TableCell>{getStatusBadge(receipt.status)}</TableCell>
                          <TableCell>
                            {receipt.closedBy ? (
                              <div className="text-sm">
                                <p className="font-medium">{receipt.closedBy}</p>
                                {receipt.closedDate && (
                                  <p className="text-muted-foreground text-xs">
                                    {format(receipt.closedDate, "MMM dd")}
                                  </p>
                                )}
                              </div>
                            ) : "-"}
                          </TableCell>
                          <TableCell>
                            {receipt.attachments.length > 0 ? (
                              <Badge variant="secondary" className="gap-1">
                                <Paperclip className="h-3 w-3" />
                                {receipt.attachments.length}
                              </Badge>
                            ) : "-"}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedReceipt(receipt);
                                setIsDetailOpen(true);
                              }}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>

      {/* Detail Modal */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Receipt className="h-5 w-5 text-primary" />
              Receipt Details - {selectedReceipt?.receiptNumber}
            </DialogTitle>
          </DialogHeader>
          {selectedReceipt && (
            <div className="space-y-6">
              {/* Status Banner */}
              <div className={cn(
                "p-4 rounded-lg",
                selectedReceipt.status === "closed" && "bg-success/10 border border-success/20",
                selectedReceipt.status === "pending" && "bg-warning/10 border border-warning/20",
                selectedReceipt.status === "processing" && "bg-info/10 border border-info/20",
                selectedReceipt.status === "rejected" && "bg-destructive/10 border border-destructive/20",
              )}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {getStatusBadge(selectedReceipt.status)}
                    {selectedReceipt.closedBy && (
                      <span className="text-sm text-muted-foreground">
                        by {selectedReceipt.closedBy}
                      </span>
                    )}
                  </div>
                  {selectedReceipt.closedDate && (
                    <span className="text-sm text-muted-foreground">
                      {format(selectedReceipt.closedDate, "PPP")}
                    </span>
                  )}
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label className="text-muted-foreground">Receipt Number</Label>
                  <p className="font-medium">{selectedReceipt.receiptNumber}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-muted-foreground">Order Number</Label>
                  <p className="font-medium">{selectedReceipt.orderNumber}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-muted-foreground">Date</Label>
                  <p className="font-medium">{format(selectedReceipt.date, "PPP")}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-muted-foreground">Amount</Label>
                  <p className="font-medium">{selectedReceipt.amount || "Not specified"}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-muted-foreground">Vendor</Label>
                  <p className="font-medium">{selectedReceipt.vendor || "Not specified"}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-muted-foreground">Submitted By</Label>
                  <p className="font-medium">{selectedReceipt.submittedBy}</p>
                  <p className="text-xs text-muted-foreground">
                    {format(selectedReceipt.submittedDate, "PPP")}
                  </p>
                </div>
              </div>

              {/* Notes */}
              {selectedReceipt.notes && (
                <div className="space-y-1">
                  <Label className="text-muted-foreground">Notes</Label>
                  <p className="text-sm bg-muted/50 p-3 rounded-lg">{selectedReceipt.notes}</p>
                </div>
              )}

              {/* Attachments */}
              <div className="space-y-2">
                <Label className="text-muted-foreground">Attachments</Label>
                {selectedReceipt.attachments.length > 0 ? (
                  <div className="space-y-2">
                    {selectedReceipt.attachments.map((file, index) => (
                      <div 
                        key={index}
                        className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                      >
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-primary" />
                          <span className="text-sm">{file}</span>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No attachments</p>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-4 border-t">
                {selectedReceipt.status === "pending" && (
                  <>
                    <Button className="flex-1">
                      <Check className="h-4 w-4 mr-2" />
                      Approve
                    </Button>
                    <Button variant="destructive" className="flex-1">
                      <XCircle className="h-4 w-4 mr-2" />
                      Reject
                    </Button>
                  </>
                )}
                {selectedReceipt.status === "closed" && (
                  <Button variant="outline" className="flex-1">
                    <Download className="h-4 w-4 mr-2" />
                    Download All
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Receipts;
 