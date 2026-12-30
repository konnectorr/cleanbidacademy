"use client";

import { useMemo, useState } from "react";
import {
  cleaningPrice,
  cleaningTime,
  commercialBid,
  earnings,
  employeeCost,
  generateBusinessNames,
  profitMargin,
  startupCost,
  type BidPricingMode,
} from "@/lib/calculators";

function Field({ label, value, onChange, type = "number" }: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <label className="block text-sm font-medium text-navy">
      {label}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
      />
    </label>
  );
}

function Result({ children }: { children: React.ReactNode }) {
  return <div className="mt-6 rounded-xl bg-soft p-4 text-sm leading-7 text-ink">{children}</div>;
}

export function PriceCalculator() {
  const [hours, setHours] = useState("3");
  const [rate, setRate] = useState("22");
  const [supplies, setSupplies] = useState("12");
  const [overhead, setOverhead] = useState("15");
  const [margin, setMargin] = useState("25");
  const result = useMemo(() => {
    try {
      return cleaningPrice({
        hours: Number(hours),
        hourlyLabor: Number(rate),
        supplies: Number(supplies),
        overheadPercent: Number(overhead),
        marginPercent: Number(margin),
      });
    } catch {
      return null;
    }
  }, [hours, rate, supplies, overhead, margin]);
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="space-y-3">
        <Field label="Hours on the job" value={hours} onChange={setHours} />
        <Field label="Labor cost per hour ($)" value={rate} onChange={setRate} />
        <Field label="Supplies ($)" value={supplies} onChange={setSupplies} />
        <Field label="Overhead (%)" value={overhead} onChange={setOverhead} />
        <Field label="Desired profit margin (%)" value={margin} onChange={setMargin} />
      </div>
      {result ? (
        <Result>
          <p>Cost: ${result.cost.toFixed(2)}</p>
          <p>Price at your margin: ${result.price.toFixed(2)}</p>
          <p>Profit: ${result.profit.toFixed(2)}</p>
          <p>Equivalent markup: {result.markupPercent.toFixed(2)}%</p>
          <p className="mt-2 text-slate-600">Margin is profit divided by price. Markup is profit divided by cost.</p>
        </Result>
      ) : (
        <Result>Enter valid numbers. Margin must stay below 100%.</Result>
      )}
    </div>
  );
}

export function StartupCalculator() {
  const [rows, setRows] = useState([
    { name: "Basic kit and chemicals", amount: "250" },
    { name: "Insurance deposit", amount: "400" },
    { name: "Registration and local fees", amount: "150" },
    { name: "Simple website and listings", amount: "80" },
  ]);
  const result = startupCost(rows.map((r) => ({ name: r.name, amount: Number(r.amount) || 0 })));
  return (
    <div>
      {rows.map((row, i) => (
        <div key={row.name} className="mb-3 grid gap-2 md:grid-cols-2">
          <Field label="Item" type="text" value={row.name} onChange={(v) => setRows(rows.map((r, idx) => (idx === i ? { ...r, name: v } : r)))} />
          <Field label="Amount ($)" value={row.amount} onChange={(v) => setRows(rows.map((r, idx) => (idx === i ? { ...r, amount: v } : r)))} />
        </div>
      ))}
      <Result>
        <p>Estimated startup total: ${result.total.toFixed(2)}</p>
        <p className="text-slate-600">This is a planning total from the numbers you entered, not a quote or a required budget.</p>
      </Result>
    </div>
  );
}

export function EarningsCalculator() {
  const [jobs, setJobs] = useState("8");
  const [ticket, setTicket] = useState("140");
  const [weeks, setWeeks] = useState("48");
  const [cost, setCost] = useState("45");
  const result = earnings({ jobsPerWeek: Number(jobs), averageTicket: Number(ticket), weeksPerYear: Number(weeks), costPercent: Number(cost) });
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="space-y-3">
        <Field label="Jobs per week" value={jobs} onChange={setJobs} />
        <Field label="Average ticket ($)" value={ticket} onChange={setTicket} />
        <Field label="Working weeks per year" value={weeks} onChange={setWeeks} />
        <Field label="Costs as % of revenue" value={cost} onChange={setCost} />
      </div>
      <Result>
        <p>Weekly revenue: ${result.weeklyRevenue.toFixed(2)}</p>
        <p>Annual revenue: ${result.annualRevenue.toFixed(2)}</p>
        <p>Annual profit after the cost percentage: ${result.annualProfit.toFixed(2)}</p>
        <p className="text-slate-600">This is arithmetic on your inputs. It is not a forecast or a promise of income.</p>
      </Result>
    </div>
  );
}

export function NameGenerator() {
  const [seed, setSeed] = useState("neighborhood clean");
  const names = generateBusinessNames(seed);
  return (
    <div>
      <Field label="Words that describe the business" type="text" value={seed} onChange={setSeed} />
      <ul className="mt-4 grid gap-2 md:grid-cols-2">
        {names.map((name) => (
          <li key={name} className="rounded-lg border border-slate-200 bg-white px-3 py-2">{name}</li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-slate-600">
        These are naming ideas only. They do not mean a trademark, domain, or business name is available. Search the relevant registries before you use a name.
      </p>
    </div>
  );
}

export function BidCalculator() {
  const [propertyType, setPropertyType] = useState("Office");
  const [sqft, setSqft] = useState("12000");
  const [rate, setRate] = useState("3000");
  const [visits, setVisits] = useState("20");
  const [crew, setCrew] = useState("2");
  const [labor, setLabor] = useState("18");
  const [burden, setBurden] = useState("22");
  const [equipment, setEquipment] = useState("8");
  const [consumables, setConsumables] = useState("14");
  const [transport, setTransport] = useState("12");
  const [insurance, setInsurance] = useState("180");
  const [overhead, setOverhead] = useState("12");
  const [mode, setMode] = useState<BidPricingMode>("margin");
  const [desired, setDesired] = useState("20");
  const result = useMemo(() => {
    try {
      return commercialBid({
        propertyType,
        cleanableSqFt: Number(sqft),
        productionRateSqFtPerHour: Number(rate),
        visitsPerMonth: Number(visits),
        crewSize: Number(crew),
        laborRate: Number(labor),
        payrollBurdenPercent: Number(burden),
        equipmentPerVisit: Number(equipment),
        consumablesPerVisit: Number(consumables),
        transportPerVisit: Number(transport),
        insuranceMonthly: Number(insurance),
        overheadPercent: Number(overhead),
        pricingMode: mode,
        desiredPercent: Number(desired),
      });
    } catch {
      return null;
    }
  }, [propertyType, sqft, rate, visits, crew, labor, burden, equipment, consumables, transport, insurance, overhead, mode, desired]);

  return (
    <div>
      <div className="grid gap-3 md:grid-cols-3">
        <Field label="Property type" type="text" value={propertyType} onChange={setPropertyType} />
        <Field label="Cleanable sq ft" value={sqft} onChange={setSqft} />
        <Field label="Production rate (sq ft / hour)" value={rate} onChange={setRate} />
        <Field label="Visits per month" value={visits} onChange={setVisits} />
        <Field label="Crew size" value={crew} onChange={setCrew} />
        <Field label="Labor rate ($/hour)" value={labor} onChange={setLabor} />
        <Field label="Payroll burden (%)" value={burden} onChange={setBurden} />
        <Field label="Equipment per visit ($)" value={equipment} onChange={setEquipment} />
        <Field label="Consumables per visit ($)" value={consumables} onChange={setConsumables} />
        <Field label="Transport per visit ($)" value={transport} onChange={setTransport} />
        <Field label="Insurance per month ($)" value={insurance} onChange={setInsurance} />
        <Field label="Overhead (%)" value={overhead} onChange={setOverhead} />
        <label className="block text-sm font-medium text-navy">
          Pricing mode
          <select value={mode} onChange={(e) => setMode(e.target.value as BidPricingMode)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">
            <option value="margin">Profit margin</option>
            <option value="markup">Markup</option>
          </select>
        </label>
        <Field label={mode === "margin" ? "Desired margin (%)" : "Desired markup (%)"} value={desired} onChange={setDesired} />
      </div>
      {result ? (
        <Result>
          <p>Labor hours per visit: {result.laborHoursPerVisit}</p>
          <p>Visit duration with this crew: {result.durationHoursPerVisit} hours</p>
          <p>Cost per visit: ${result.directCostPerVisit.toFixed(2)}</p>
          <p>Monthly cost: ${result.monthlyCost.toFixed(2)}</p>
          <p>Recommended monthly bid: ${result.recommendedMonthlyBid.toFixed(2)}</p>
          <p>Annual contract value: ${result.annualContractValue.toFixed(2)}</p>
          <p>Break-even monthly: ${result.breakEvenMonthly.toFixed(2)}</p>
          <p>Operating profit: ${result.operatingProfitMonthly.toFixed(2)}</p>
          <p>Resulting margin: {result.operatingMarginPercent}% · resulting markup: {result.markupPercent}%</p>
          <p className="mt-2 text-slate-600">
            A {desired}% margin is not the same as a {desired}% markup. Margin divides cost by (1 − margin). Markup multiplies cost by (1 + markup).
          </p>
          <button type="button" onClick={() => window.print()} className="mt-3 rounded-lg border border-slate-300 bg-white px-3 py-2 font-semibold">
            Print bid summary
          </button>
        </Result>
      ) : (
        <Result>Check the inputs. Production rate, crew size, and visits must be greater than zero. Margin must stay below 100%.</Result>
      )}
      <p className="mt-4 text-sm">
        After you have a number, read <a className="text-brand" href="/courses/professional">CleanBid Professional</a> for the estimating lessons. The calculator does not replace a walkthrough or the solicitation.
      </p>
    </div>
  );
}

export function MarginCalculator() {
  const [price, setPrice] = useState("200");
  const [cost, setCost] = useState("140");
  const result = profitMargin({ price: Number(price) || 0, cost: Number(cost) || 0 });
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="space-y-3">
        <Field label="Price ($)" value={price} onChange={setPrice} />
        <Field label="Cost ($)" value={cost} onChange={setCost} />
      </div>
      <Result>
        <p>Profit: ${result.profit.toFixed(2)}</p>
        <p>Margin: {result.marginPercent}%</p>
        <p>Markup: {result.markupPercent}%</p>
      </Result>
    </div>
  );
}

export function EmployeeCalculator() {
  const [wage, setWage] = useState("17");
  const [hours, setHours] = useState("30");
  const [tax, setTax] = useState("10");
  const [benefits, setBenefits] = useState("150");
  const [comp, setComp] = useState("6");
  const result = employeeCost({
    hourlyWage: Number(wage),
    hoursPerWeek: Number(hours),
    payrollTaxPercent: Number(tax),
    benefitsMonthly: Number(benefits),
    workersCompPercent: Number(comp),
  });
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="space-y-3">
        <Field label="Hourly wage ($)" value={wage} onChange={setWage} />
        <Field label="Hours per week" value={hours} onChange={setHours} />
        <Field label="Payroll tax (%)" value={tax} onChange={setTax} />
        <Field label="Benefits per month ($)" value={benefits} onChange={setBenefits} />
        <Field label="Workers' compensation (%)" value={comp} onChange={setComp} />
      </div>
      <Result>
        <p>Weekly wage: ${result.weeklyWage.toFixed(2)}</p>
        <p>Weekly burden: ${result.burden.toFixed(2)}</p>
        <p>Monthly loaded cost: ${result.monthlyCost.toFixed(2)}</p>
        <p className="text-slate-600">Confirm tax and insurance rates with your payroll provider or accountant.</p>
      </Result>
    </div>
  );
}

export function TimeEstimator() {
  const [sqft, setSqft] = useState("1800");
  const [rate, setRate] = useState("700");
  const [crew, setCrew] = useState("2");
  const result = cleaningTime({ cleanableSqFt: Number(sqft), productionRateSqFtPerHour: Number(rate) || 1, crewSize: Number(crew) || 1 });
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="space-y-3">
        <Field label="Cleanable sq ft" value={sqft} onChange={setSqft} />
        <Field label="Production rate" value={rate} onChange={setRate} />
        <Field label="Crew size" value={crew} onChange={setCrew} />
      </div>
      <Result>
        <p>Labor hours: {result.laborHours}</p>
        <p>Duration: {result.durationHours} hours</p>
      </Result>
    </div>
  );
}

export function QuoteGenerator() {
  const [business, setBusiness] = useState("Your cleaning business");
  const [client, setClient] = useState("Client name");
  const [scope, setScope] = useState("Biweekly residential clean");
  const [amount, setAmount] = useState("160");
  async function download() {
    const res = await fetch("/api/quote-pdf", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        businessName: business,
        clientName: client,
        lines: [{ label: scope, amount: `$${Number(amount).toFixed(2)}` }],
        total: `$${Number(amount).toFixed(2)}`,
        notes: "Scope and price are estimates until you confirm the walkthrough.",
      }),
    });
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cleanbid-quote.pdf";
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <div className="space-y-3">
      <Field label="Business name" type="text" value={business} onChange={setBusiness} />
      <Field label="Client name" type="text" value={client} onChange={setClient} />
      <Field label="Scope" type="text" value={scope} onChange={setScope} />
      <Field label="Quoted amount ($)" value={amount} onChange={setAmount} />
      <button type="button" onClick={download} className="rounded-lg bg-brand px-4 py-2 font-semibold text-white">
        Download PDF quote
      </button>
    </div>
  );
}
