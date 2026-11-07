import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Plus, Search } from "lucide-react";

const invoices = [
  {
    invoice: "INV001",
    paymentStatus: "Paid",
    totalAmount: "$250.00",
    paymentMethod: "Credit Card",
  },
  {
    invoice: "INV002",
    paymentStatus: "Pending",
    totalAmount: "$150.00",
    paymentMethod: "PayPal",
  },
  {
    invoice: "INV003",
    paymentStatus: "Unpaid",
    totalAmount: "$350.00",
    paymentMethod: "Bank Transfer",
  },
  {
    invoice: "INV004",
    paymentStatus: "Paid",
    totalAmount: "$450.00",
    paymentMethod: "Credit Card",
  },
  {
    invoice: "INV005",
    paymentStatus: "Paid",
    totalAmount: "$550.00",
    paymentMethod: "PayPal",
  },
  {
    invoice: "INV006",
    paymentStatus: "Pending",
    totalAmount: "$200.00",
    paymentMethod: "Bank Transfer",
  },
  {
    invoice: "INV007",
    paymentStatus: "Unpaid",
    totalAmount: "$300.00",
    paymentMethod: "Credit Card",
  },
]

export default function Admins() {

  return (
    <>
      <div>
        <h2 className="text-2xl font-extrabold">Clinic admins</h2>
        <p className="text-sm text-[#5B6B80]">
          Accounts for the clinics you onboard.
        </p>
      </div>
      <div className="mt-4 relative ">
        <Input
          placeholder="Search doctors, clinics..."
          type="text"
          className="h-11 rounded-[12px] bg-white pl-9 text-[13px]"
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      </div>

      {/* <div className="mt-4">
        <div className="flex justify-between">
          <h4 className="text-[16px] font-bold text-[#0B1B3F]">
            Recent clinic admins
          </h4>
          <button className="text-[13px] text-[#1D6BF3] font-semibold">
            view all
          </button>
        </div>
        <div className="mt-4">
          <div className="mb-3 h-16 rounded-[18px] bg-white border border-[#EEF2F8] py-3 px-3.5 flex justify-between items-center">
            <div className="w-10 h-10 rounded-full bg-[#DBE8FD] text-[12px] flex justify-center items-center font-bold text-[#1D4ED8]">
              AK
            </div>
            <div className="flex flex-col">
              <p className="font-semibold text-sm text-[#0B1B3F]">Amine k.</p>
              <p className="text-[12px] text-[#5B6B80]">Atlas Medical Center</p>
            </div>
            <div className="text-[11px] px-2.5 py-0.75 text-[#166534] bg-[#DCFCE7] rounded-full">
              Active
            </div>
          </div>
          <div className="mb-3 h-16 rounded-[18px] bg-white border border-[#EEF2F8] py-3 px-3.5 flex justify-between items-center">
            <div className="w-10 h-10 rounded-full bg-[#DBE8FD] text-[12px] flex justify-center items-center font-bold text-[#1D4ED8]">
              AK
            </div>
            <div className="flex flex-col">
              <p className="font-semibold text-sm text-[#0B1B3F]">Amine k.</p>
              <p className="text-[12px] text-[#5B6B80]">Atlas Medical Center</p>
            </div>
            <div className="text-[11px] px-2.5 py-0.75 text-[#166534] bg-[#DCFCE7] rounded-full">
              Active
            </div>
          </div>
          <div className="mb-3 h-16 rounded-[18px] bg-white border border-[#EEF2F8] py-3 px-3.5 flex justify-between items-center">
            <div className="w-10 h-10 rounded-full bg-[#DBE8FD] text-[12px] flex justify-center items-center font-bold text-[#1D4ED8]">
              AK
            </div>
            <div className="flex flex-col">
              <p className="font-semibold text-sm text-[#0B1B3F]">Amine k.</p>
              <p className="text-[12px] text-[#5B6B80]">Atlas Medical Center</p>
            </div>
            <div className="text-[11px] px-2.5 py-0.75 text-[#166534] bg-[#DCFCE7] rounded-full">
              Active
            </div>
          </div>
          <div className="mb-3 h-16 rounded-[18px] bg-white border border-[#EEF2F8] py-3 px-3.5 flex justify-between items-center">
            <div className="w-10 h-10 rounded-full bg-[#DBE8FD] text-[12px] flex justify-center items-center font-bold text-[#1D4ED8]">
              AK
            </div>
            <div className="flex flex-col">
              <p className="font-semibold text-sm text-[#0B1B3F]">Amine k.</p>
              <p className="text-[12px] text-[#5B6B80]">Atlas Medical Center</p>
            </div>
            <div className="text-[11px] px-2.5 py-0.75 text-[#166534] bg-[#DCFCE7] rounded-full">
              Active
            </div>
          </div>
          <div className="mb-3 h-16 rounded-[18px] bg-white border border-[#EEF2F8] py-3 px-3.5 flex justify-between items-center">
            <div className="w-10 h-10 rounded-full bg-[#DBE8FD] text-[12px] flex justify-center items-center font-bold text-[#1D4ED8]">
              AK
            </div>
            <div className="flex flex-col">
              <p className="font-semibold text-sm text-[#0B1B3F]">Amine k.</p>
              <p className="text-[12px] text-[#5B6B80]">Atlas Medical Center</p>
            </div>
            <div className="text-[11px] px-2.5 py-0.75 text-[#166534] bg-[#DCFCE7] rounded-full">
              Active
            </div>
          </div>
          <div className="mb-3 h-16 rounded-[18px] bg-white border border-[#EEF2F8] py-3 px-3.5 flex justify-between items-center">
            <div className="w-10 h-10 rounded-full bg-[#DBE8FD] text-[12px] flex justify-center items-center font-bold text-[#1D4ED8]">
              AK
            </div>
            <div className="flex flex-col">
              <p className="font-semibold text-sm text-[#0B1B3F]">Amine k.</p>
              <p className="text-[12px] text-[#5B6B80]">Atlas Medical Center</p>
            </div>
            <div className="text-[11px] px-2.5 py-0.75 text-[#166534] bg-[#DCFCE7] rounded-full">
              Active
            </div>
          </div>
          <div className="mb-3 h-16 rounded-[18px] bg-white border border-[#EEF2F8] py-3 px-3.5 flex justify-between items-center">
            <div className="w-10 h-10 rounded-full bg-[#DBE8FD] text-[12px] flex justify-center items-center font-bold text-[#1D4ED8]">
              AK
            </div>
            <div className="flex flex-col">
              <p className="font-semibold text-sm text-[#0B1B3F]">Amine k.</p>
              <p className="text-[12px] text-[#5B6B80]">Atlas Medical Center</p>
            </div>
            <div className="text-[11px] px-2.5 py-0.75 text-[#166534] bg-[#DCFCE7] rounded-full">
              Active
            </div>
          </div>
        </div>
      </div> */}
          <Table className="bg-amber-300 mt-8">
      <TableCaption>A list of your recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody >
        {invoices.map((invoice) => (
          <TableRow key={invoice.invoice} className="">
            <TableCell className="font-medium ">{invoice.invoice}</TableCell>
            <TableCell className="bg-green-400 px-6 py-2.5">{invoice.paymentStatus}</TableCell>
            <TableCell>{invoice.paymentMethod}</TableCell>
            <TableCell className="text-right">{invoice.totalAmount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
      <Sheet>
        <SheetTrigger
          render={
            <Button className="shadow-xl hover:bg-blue-700 active:scale-95 fixed bottom-22 right-4 z-40 w-12 h-12 bg-[#1D6BF3] px-1.5 py-0.5 rounded-[18px]">
              {" "}
              <Plus />{" "}
            </Button>
          }
        />
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Add clinic admin</SheetTitle>
            <SheetDescription>
              Create the account of the person who will set up and manage a
              clinic.
            </SheetDescription>
          </SheetHeader>
          <div className="grid flex-1 auto-rows-min gap-6 px-4">
            <div className="grid gap-3">
              <Label htmlFor="sheet-demo-name">First name</Label>
              <Input
                placeholder="First name"
                className="h-12 bg-white px-3.5 rounded-[14px] text-sm text-[#0B1B3F]"
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="sheet-demo-name">Last name</Label>
              <Input
                placeholder="Last name"
                className="h-12 bg-white px-3.5 rounded-[14px] text-sm text-[#0B1B3F]"
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="sheet-demo-name">Email address</Label>
              <Input
                placeholder="Email"
                className="h-12 bg-white px-3.5 rounded-[14px] text-sm text-[#0B1B3F]"
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="sheet-demo-name">
                <span>Phone</span>
              </Label>
              <Input
                placeholder="Admin phone number"
                className="h-12 bg-white px-3.5 rounded-[14px] text-sm text-[#0B1B3F]"
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="sheet-demo-name">
                <span>Temporary password</span>
              </Label>
              <Input
                placeholder="Min. 8 characters"
                className="h-12 bg-white px-3.5 rounded-[14px] text-sm text-[#0B1B3F]"
              />
            </div>
          </div>
          <SheetFooter>
            <Button
              type="submit"
              className="bg-[#1D6BF3] hover:bg-blue-700 h-12 px-4.5 rounded-[14px] text-sm font-semibold"
            >
              Create clinic admin
            </Button>
            <SheetClose
              render={
                <Button variant="outline" className="h-10">
                  Close
                </Button>
              }
            />
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}
