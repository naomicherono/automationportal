import { useState } from 'react';
import { Calendar, Eye, Download, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const reviewsData = [
  {
    crqNumber: 'CRQ-2025-015',
    filename: 'monthly_review_jan_2025.xlsx',
    submissionDate: '2025-01-31 23:59',
    status: 'sent',
    recipients: ['manager@safaricom.co.ke', 'team@safaricom.co.ke'],
    emailSentAt: '2025-02-01 00:15',
  },
  {
    crqNumber: 'CRQ-2023-112',
    filename: 'monthly_review_dec_2023.xlsx',
    submissionDate: '2023-12-31 23:45',
    status: 'sent',
    recipients: ['manager@safaricom.co.ke'],
    emailSentAt: '2025-01-01 00:10',
  },
  {
    crqNumber: 'CRQ-2023-089',
    filename: 'monthly_review_nov_2023.xlsx',
    submissionDate: '2023-11-30 22:30',
    status: 'pending',
    recipients: [],
    emailSentAt: null,
  },
];

export function MonthlyReviewsPage() {
  const [selectedReview, setSelectedReview] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewDetails = (review: any) => {
    setSelectedReview(review);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Filter Section */}
      <Card>
        <CardHeader>
          <CardTitle>Filter Reviews</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <Button variant="outline" className="gap-2">
              <Calendar className="h-4 w-4" />
              This Month
            </Button>
            <Button variant="outline" className="gap-2">
              <Calendar className="h-4 w-4" />
              Last Month
            </Button>
            <Button variant="outline" className="gap-2">
              <Calendar className="h-4 w-4" />
              Last 3 Months
            </Button>
            <Button variant="outline" className="gap-2">
              <Calendar className="h-4 w-4" />
              Custom Range
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Reviews Table */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly User Reviews</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>CRQ Number</TableHead>
                <TableHead>Excel Filename</TableHead>
                <TableHead>Submission Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reviewsData.map((review) => (
                <TableRow key={review.crqNumber}>
                  <TableCell className="font-medium">{review.crqNumber}</TableCell>
                  <TableCell>{review.filename}</TableCell>
                  <TableCell>{review.submissionDate}</TableCell>
                  <TableCell>
                    {review.status === 'sent' ? (
                      <Badge variant="default" className="gap-1">
                        <CheckCircle className="h-3 w-3" />
                        Email Sent
                      </Badge>
                    ) : (
                      <Badge variant="secondary">Pending</Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleViewDetails(review)}
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Details Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Review Details - {selectedReview?.crqNumber}</DialogTitle>
          </DialogHeader>
          {selectedReview && (
            <div className="space-y-6">
              {/* Summary */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">CRQ Number</p>
                  <p className="text-sm font-semibold">{selectedReview.crqNumber}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Status</p>
                  <p className="text-sm font-semibold capitalize">{selectedReview.status}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Submission Date</p>
                  <p className="text-sm font-semibold">{selectedReview.submissionDate}</p>
                </div>
                {selectedReview.emailSentAt && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Email Sent At</p>
                    <p className="text-sm font-semibold">{selectedReview.emailSentAt}</p>
                  </div>
                )}
              </div>

              {/* Recipients */}
              {selectedReview.recipients.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">Recipients</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedReview.recipients.map((email: string) => (
                      <Badge key={email} variant="secondary">
                        {email}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Download Button */}
              <Button className="w-full" size="lg">
                <Download className="h-4 w-4 mr-2" />
                Download Excel Report
              </Button>

              {/* Metadata */}
              <div className="border-t pt-4">
                <p className="text-sm font-medium mb-2">Additional Information</p>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>• Total users reviewed: 1,247</p>
                  <p>• Active users: 1,189</p>
                  <p>• Inactive users: 58</p>
                  <p>• File size: 2.4 MB</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
