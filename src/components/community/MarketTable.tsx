import { component$ } from "@builder.io/qwik";
import { MARKET_PERIOD, MARKET_UPDATED, marketRows } from "~/config/market";

export const MarketTable = component$(() => {
  return (
    <div class="mt-8 overflow-x-auto">
      <table class="w-full border-collapse bg-white text-left text-sm sm:text-base text-hsb-text">
        <caption class="mb-3 text-left text-sm text-hsb-muted">
          Heritage at Stonebridge closed sales, {MARKET_PERIOD}. Source: public MLS-fed sales records,
          read {MARKET_UPDATED}. Deemed reliable, not guaranteed.
        </caption>
        <thead>
          <tr class="border-b-2 border-hsb-sand text-hsb-dark">
            <th scope="col" class="px-2 py-3 sm:p-3">Home size</th>
            <th scope="col" class="px-2 py-3 sm:p-3">Sales</th>
            <th scope="col" class="px-2 py-3 sm:p-3">Sold price range</th>
            <th scope="col" class="px-2 py-3 sm:p-3">Median</th>
          </tr>
        </thead>
        <tbody>
          {marketRows.map((row) => (
            <tr key={row.size} class="border-b border-hsb-sand">
              <th scope="row" class="px-2 py-3 sm:p-3 font-semibold text-hsb-dark">{row.size}</th>
              <td class="px-2 py-3 sm:p-3">{row.sales}</td>
              <td class="px-2 py-3 sm:p-3">{row.range}</td>
              <td class="px-2 py-3 sm:p-3">{row.median}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});
