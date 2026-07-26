"use client";

import { useEffect, useState } from "react";
import { Receipt } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";
import { TableShell, Thead, Th, Tr, Td } from "@/components/ui/Table";
import { Badge, statusTone } from "@/components/ui/Card";
import { Spinner, EmptyState } from "@/components/ui/Feedback";
import Pagination from "@/components/ui/Pagination";
import { formatCredits, formatDate } from "@/lib/utils";

export default function MyContributionsPage() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (!user?.email) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional: show loading state while refetching
    setData(null);
    api
      .get(`/contributions/supporter/${encodeURIComponent(user.email)}?page=${page}&limit=8`)
      .then(setData)
      .catch(() => setData({ contributions: [], totalPages: 1 }));
  }, [user?.email, page]);

  return (
    <div className="space-y-5">
      {data === null ? (
        <Spinner />
      ) : data.contributions.length === 0 ? (
        <EmptyState icon={Receipt} title="No contributions yet" description="Explore campaigns to make your first pledge." />
      ) : (
        <>
          <TableShell>
            <Thead>
              <Th>Campaign</Th>
              <Th>Creator</Th>
              <Th>Amount</Th>
              <Th>Date</Th>
              <Th>Status</Th>
            </Thead>
            <tbody>
              {data.contributions.map((c) => (
                <Tr key={c._id}>
                  <Td className="font-medium text-ink">{c.campaign_title}</Td>
                  <Td className="text-ink/60">{c.creator_name}</Td>
                  <Td className="stat-figure">{formatCredits(c.contribution_amount)}</Td>
                  <Td className="text-ink/50 stat-figure">{formatDate(c.current_date)}</Td>
                  <Td>
                    <Badge tone={statusTone(c.status)}>{c.status}</Badge>
                  </Td>
                </Tr>
              ))}
            </tbody>
          </TableShell>
          <Pagination page={page} totalPages={data.totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}
