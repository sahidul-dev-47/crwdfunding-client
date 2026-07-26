"use client";

import { useEffect, useState } from "react";
import { Trash2, Users } from "lucide-react";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/Toast";
import { TableShell, Thead, Th, Tr, Td } from "@/components/ui/Table";
import { Select } from "@/components/ui/Field";
import { Spinner, EmptyState } from "@/components/ui/Feedback";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import { formatCredits, initials } from "@/lib/utils";

export default function ManageUsersPage() {
  const toast = useToast();
  const [users, setUsers] = useState(null);
  const [removing, setRemoving] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = () => api.get("/users").then(setUsers).catch(() => setUsers([]));
  useEffect(() => {
    load();
  }, []);

  async function handleRoleChange(id, role) {
    try {
      await api.patch(`/users/role/${id}`, { role });
      setUsers((u) => u.map((x) => (x._id === id ? { ...x, role } : x)));
      toast.success("Role updated");
    } catch (err) {
      toast.error(err.message || "Could not update role");
    }
  }

  async function handleRemove() {
    setBusy(true);
    try {
      await api.delete(`/users/${removing._id}`);
      setUsers((u) => u.filter((x) => x._id !== removing._id));
      toast.success("User removed");
      setRemoving(null);
    } catch (err) {
      toast.error(err.message || "Could not remove user");
    } finally {
      setBusy(false);
    }
  }

  if (users === null) return <Spinner />;
  if (users.length === 0) return <EmptyState icon={Users} title="No users found" />;

  return (
    <>
      <TableShell>
        <Thead>
          <Th>User</Th>
          <Th>Email</Th>
          <Th>Role</Th>
          <Th>Credits</Th>
          <Th></Th>
        </Thead>
        <tbody>
          {users.map((u) => (
            <Tr key={u._id}>
              <Td>
                <div className="flex items-center gap-2.5">
                  <span className="size-8 rounded-full bg-ink text-paper flex items-center justify-center text-xs font-semibold overflow-hidden shrink-0">
                    {u.photoURL ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={u.photoURL} alt="" className="size-full object-cover" />
                    ) : (
                      initials(u.name)
                    )}
                  </span>
                  <span className="font-medium text-ink">{u.name}</span>
                </div>
              </Td>
              <Td className="text-ink/55">{u.email}</Td>
              <Td>
                <Select value={u.role} onChange={(e) => handleRoleChange(u._id, e.target.value)} className="!w-36 !py-1.5 text-xs">
                  <option value="Supporter">Supporter</option>
                  <option value="Creator">Creator</option>
                  <option value="Admin">Admin</option>
                </Select>
              </Td>
              <Td className="stat-figure">{formatCredits(u.credits)}</Td>
              <Td>
                <button onClick={() => setRemoving(u)} className="p-2 rounded-control hover:bg-danger-soft text-danger" aria-label="Remove">
                  <Trash2 className="size-4" />
                </button>
              </Td>
            </Tr>
          ))}
        </tbody>
      </TableShell>

      <Modal open={!!removing} onClose={() => setRemoving(null)} title="Remove user?" maxWidth="max-w-sm">
        {removing && (
          <div className="space-y-5">
            <p className="text-sm text-ink/65">
              This permanently removes <strong className="text-ink">{removing.name}</strong> from the platform.
            </p>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 justify-center" onClick={() => setRemoving(null)}>
                Cancel
              </Button>
              <Button variant="danger" className="flex-1 justify-center" loading={busy} onClick={handleRemove}>
                Remove
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
