import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  LuCheck,
  LuMail,
  LuPhone,
  LuRotateCcw,
  LuTrash2,
  LuUserPlus,
} from "react-icons/lu";
import api from "@/APIs/api";
import { getErrorMessage } from "@/services/authService";
import { DashTitle } from "@/components/custom-ui/DashTitle";
import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { formatDate, getPaginationPages } from "@/utils/helperFunctions";

type ContactMessage = {
  id: string;
  type: "clinic_request" | "report";
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  message: string;
  status: "new" | "resolved";
  created_at: string;
};

const TABS = [
  { value: "clinic_request", label: "Account requests" },
  { value: "report", label: "Reports" },
];

const STATUSES = [
  { value: "new", label: "New" },
  { value: "resolved", label: "Resolved" },
  { value: "all", label: "All" },
];

const LIMIT = 6;

export default function Inbox() {
  const navigate = useNavigate();
  const [type, setType] = useState("clinic_request");
  const [status, setStatus] = useState("new");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/contact", {
          params: {
            type,
            status: status === "all" ? undefined : status,
            page,
            limit: LIMIT,
          },
        });
        setMessages(res.data.data);
        setTotalPages(res.data.meta.totalPages || 1);
      } catch (error) {
        toast.error(getErrorMessage(error));
      }
    };
    load();
  }, [type, status, page, refreshKey]);

  const changeTab = (value: string) => {
    setType(value);
    setPage(1);
  };

  const changeStatus = (value: string) => {
    setStatus(value);
    setPage(1);
  };

  const toggleStatus = async (message: ContactMessage) => {
    const newStatus = message.status === "new" ? "resolved" : "new";
    try {
      await api.patch(`/contact/${message.id}/status`, { status: newStatus });
      setMessages((currentMessages) =>
        status === "all"
          ? currentMessages.map((currentMessage) =>
              currentMessage.id === message.id
                ? { ...currentMessage, status: newStatus }
                : currentMessage,
            )
          : currentMessages.filter(
              (currentMessage) => currentMessage.id !== message.id,
            ),
      );
      if (status !== "all" && messages.length === 1 && page > 1) {
        setPage(page - 1);
      } else {
        setRefreshKey((currentKey) => currentKey + 1);
      }
      toast.success(
        newStatus === "resolved" ? "Marked as resolved." : "Moved back to new.",
      );
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  const deleteMessage = async (message: ContactMessage) => { 
    if (
      !window.confirm(
        `Delete the message from ${message.first_name} ${message.last_name}?`,
      )
    ) {
      return;
    }
    try {
      await api.delete(`/contact/${message.id}`);
      toast.success("Message deleted.");
      if (messages.length === 1 && page > 1) {
        setPage(page - 1);
      }
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <>
      <DashTitle
        subtitle="Inbox"
        title="Requests & reports"
        Description="Messages sent from the public contact page."
      />

      <div className="-mt-12 px-6 pb-18 md:px-12">
        <div className="rounded-[20px] border border-[#EEF2F8] bg-white p-6 shadow-[0_6px_24px_rgba(15,23,42,0.035)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-1 rounded-[14px] bg-[#EEF2F8] p-1">
              {TABS.map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => changeTab(tab.value)}
                  className={`rounded-[11px] px-4 py-2 text-sm font-semibold ${
                    type === tab.value
                      ? "bg-white text-[#1D6BF3] shadow-sm"
                      : "text-[#5B6B80]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <select
              value={status}
              onChange={(e) => changeStatus(e.target.value)}
              aria-label="Filter by status"
              className="h-9 rounded-[12px] border border-[#E2E8F0] bg-white px-3 text-sm"
            >
              {STATUSES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

           <div className="flex items-center justify-between gap-3 py-5">
            <div>
              <h3 className="text-[17px] font-bold text-[#0B1B3F]">
                {type === "clinic_request" ? "Account requests" : "Reports"}
              </h3>
              <p className="mt-1 text-xs text-[#64748B]">
                {messages.length} message{messages.length !== 1 && "s"} found
              </p>
            </div>
          </div>

          {messages.length > 0 && (
            <ul className="mt-5 grid gap-3">
              {messages.map((message) => (
                <li
                  key={message.id}
                  className="rounded-xl border border-[#EEF2F8] p-4"
                >
                  <div className="flex justify-between gap-3">
                    <h3 className="text-sm font-bold text-[#0B1B3F]">
                      {message.first_name} {message.last_name}
                    </h3>
                    <span className="text-xs text-[#94A3B8]">
                      {formatDate(message.created_at)}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#5B6B80]">
                    <a
                      href={`mailto:${message.email}`}
                      className="flex items-center gap-1.5"
                    >
                      <LuMail /> {message.email}
                    </a>
                    {message.phone && (
                      <span className="flex items-center gap-1.5">
                        <LuPhone /> {message.phone}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 whitespace-pre-line break-words text-sm text-[#475569]">
                    {message.message}
                  </p>

                  <div className="mt-4 flex flex-wrap justify-end gap-2">
                    <Button
                      variant="ghost"
                      className="text-red-600 hover:bg-red-50"
                      onClick={() => deleteMessage(message)}
                    >
                      <LuTrash2 /> Delete
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => toggleStatus(message)}
                    >
                      {message.status === "new" ? (
                        <>
                          <LuCheck /> Mark resolved
                        </>
                      ) : (
                        <>
                          <LuRotateCcw /> Reopen
                        </>
                      )}
                    </Button>
                    {message.type === "clinic_request" &&
                      message.status === "new" && (
                        <Button
                          className="btnPrimary"
                          onClick={() =>
                            navigate("/dashboard/super-user/admins")
                          }
                        >
                          <LuUserPlus /> Create account
                        </Button>
                      )}
                  </div>
                </li>
              ))}
            </ul>
          )}

          <Pagination className="mt-4">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  aria-disabled={page === 1}
                  className={page === 1 ? "pointer-events-none opacity-50" : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    if (page > 1) setPage(page - 1);
                  }}
                />
              </PaginationItem>
              {getPaginationPages(page, totalPages).map((p, index) => (
                <PaginationItem key={`${p}-${index}`}>
                  {p === "..." ? (
                    <PaginationEllipsis />
                  ) : (
                    <PaginationLink
                      href="#"
                      isActive={page === p}
                      onClick={(e) => {
                        e.preventDefault();
                        setPage(p);
                      }}
                    >
                      {p}
                    </PaginationLink>
                  )}
                </PaginationItem>
              ))}
              <PaginationItem>
                <PaginationNext
                  href="#"
                  aria-disabled={page === totalPages}
                  className={page === totalPages ? "pointer-events-none opacity-50" : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    if (page < totalPages) setPage(page + 1);
                  }}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>
    </>
  );
}