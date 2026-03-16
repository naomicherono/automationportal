import { useState } from 'react';
import { Upload, Download, Eye, RotateCcw, ChevronDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';

const historyData = [
  {
    crqNumber: 'CRQ-2025-001',
    filename: 'interactions_batch_01.xlsx',
    uploadDate: '2025-01-15 10:30',
    status: 'success',
  },
  {
    crqNumber: 'CRQ-2025-002',
    filename: 'interactions_batch_02.xlsx',
    uploadDate: '2025-01-15 14:20',
    status: 'processing',
  },
  {
    crqNumber: 'CRQ-2025-003',
    filename: 'interactions_batch_03.xlsx',
    uploadDate: '2025-01-14 09:15',
    status: 'failed',
  },
];

export function InteractionsDIYPage() {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: any; label: string }> = {
      success: { variant: 'default', label: 'Completed' },
      processing: { variant: 'secondary', label: 'Processing' },
      failed: { variant: 'destructive', label: 'Failed' },
    };

    const config = variants[status] || variants.success;
    return (
      <Badge variant={config.variant} className="capitalize">
        {config.label}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      {/* Upload Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Upload Interactions File</span>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" />
              Download Template
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Drag and Drop Zone */}
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragActive
                ? 'border-primary bg-primary/5'
                : 'border-border hover:border-primary/50'
            }`}
          >
            <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-sm font-medium mb-2">
              Drag and drop your Excel file here, or
            </p>
            <label>
              <span className="text-primary cursor-pointer hover:underline">
                browse files
              </span>
              <Input
                type="file"
                accept=".xlsx,.xls"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
            {selectedFile && (
              <p className="text-sm text-muted-foreground mt-4">
                Selected: {selectedFile.name}
              </p>
            )}
          </div>

          {/* Format Requirements */}
          <Collapsible>
            <CollapsibleTrigger className="flex items-center gap-2 text-sm font-medium hover:text-primary">
              <ChevronDown className="h-4 w-4" />
              Excel Format Requirements
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-2 p-4 bg-muted rounded-lg">
              <div className="space-y-2 text-sm">
                <p className="font-medium">Required Columns:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Customer ID</li>
                  <li>Interaction Type</li>
                  <li>Date</li>
                  <li>Description</li>
                  <li>Status</li>
                </ul>
                <p className="font-medium mt-3">File Requirements:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Maximum file size: 10MB</li>
                  <li>Format: .xlsx or .xls</li>
                  <li>Maximum 1000 rows per upload</li>
                </ul>
              </div>
            </CollapsibleContent>
          </Collapsible>

          {/* Upload Button */}
          <Button className="w-full" size="lg" disabled={!selectedFile}>
            <Upload className="h-4 w-4 mr-2" />
            Upload and Process
          </Button>
        </CardContent>
      </Card>

      {/* History Table */}
      <Card>
        <CardHeader>
          <CardTitle>Upload History</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>CRQ Number</TableHead>
                <TableHead>Filename</TableHead>
                <TableHead>Upload Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {historyData.map((row) => (
                <TableRow key={row.crqNumber}>
                  <TableCell className="font-medium">{row.crqNumber}</TableCell>
                  <TableCell>{row.filename}</TableCell>
                  <TableCell>{row.uploadDate}</TableCell>
                  <TableCell>{getStatusBadge(row.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                      {row.status === 'failed' && (
                        <Button variant="ghost" size="sm">
                          <RotateCcw className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
