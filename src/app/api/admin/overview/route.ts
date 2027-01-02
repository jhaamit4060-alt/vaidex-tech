import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { getAllBillingDocuments, calculateBillingTotals } from '@/lib/billing';
import { getAllPosts } from '@/lib/blog';
import { getAllJobApplications, getAllJobs } from '@/lib/jobs';
import { getAllContactEnquiries } from '@/lib/enquiries';

export const dynamic = 'force-dynamic';

export async function GET() {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const [documents, posts, jobs, applications, enquiries] = await Promise.all([
      getAllBillingDocuments(),
      getAllPosts(),
      getAllJobs(),
      getAllJobApplications(),
      getAllContactEnquiries(),
    ]);

    let quotationCount = 0;
    let invoiceCount = 0;
    let totalQuoted = 0;
    let totalBilled = 0;
    let totalCollected = 0;
    let totalPending = 0;

    for (const doc of documents) {
      const totals = calculateBillingTotals(doc);
      if (doc.type === 'quotation') {
        quotationCount++;
        totalQuoted += totals.grandTotal;
      } else {
        invoiceCount++;
        totalBilled += totals.grandTotal;
        const paid = doc.status === 'paid' ? totals.grandTotal : totals.amountPaid;
        totalCollected += paid;
        totalPending += Math.max(0, totals.grandTotal - paid);
      }
    }

    const publishedPosts = posts.filter(p => p.status === 'published').length;
    const draftPosts = posts.filter(p => p.status === 'draft').length;
    const openJobs = jobs.filter(j => j.status === 'open').length;

    return NextResponse.json({
      stats: {
        quotationCount,
        invoiceCount,
        totalQuoted,
        totalBilled,
        totalCollected,
        totalPending,
        totalPosts: posts.length,
        publishedPosts,
        draftPosts,
        totalJobs: jobs.length,
        openJobs,
        totalApplications: applications.length,
        totalEnquiries: enquiries.length,
        newEnquiries: enquiries.filter(e => e.status === 'new').length,
      },
      recentEnquiries: enquiries.slice(0, 4).map(enq => ({
        id: enq.id,
        fullName: enq.fullName,
        companyName: enq.companyName,
        service: enq.service,
        budget: enq.budget,
        status: enq.status,
        createdAt: enq.createdAt,
      })),
      recentBilling: documents.slice(0, 5).map(doc => ({
        id: doc.id,
        documentNumber: doc.documentNumber,
        type: doc.type,
        status: doc.status,
        clientName: doc.clientCompany || doc.clientName,
        projectTitle: doc.projectTitle,
        grandTotal: calculateBillingTotals(doc).grandTotal,
        issueDate: doc.issueDate,
      })),
      recentPosts: posts.slice(0, 4).map(post => ({
        id: post.id,
        slug: post.slug,
        title: post.title,
        category: post.category,
        status: post.status,
        updatedAt: post.updatedAt,
      })),
      recentApplications: applications.slice(0, 4).map(app => ({
        id: app.id,
        fullName: app.fullName,
        jobTitle: app.jobTitle,
        experience: app.experience,
        createdAt: app.createdAt,
      })),
    });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Failed to load dashboard overview' },
      { status: 500 }
    );
  }
}
