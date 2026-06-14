import React from "react";
import { ScrollView, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import { api } from "../lib/api";
import { useTheme } from "../lib/theme";
import { useT } from "../lib/i18n";
import { useMe } from "../lib/session";
import { Header } from "../components/Header";
import { Body, Card, Heading } from "../components/ui";
import { formatMoney } from "../lib/format";

export default function Earnings() {
  const t = useTheme();
  const { t: tr } = useT();
  const driver = useMe();
  const e = useQuery(api.driver.earnings, driver ? { driverId: driver._id } : "skip");
  return (
    <View style={{ flex: 1, backgroundColor: t.colors.surface.page }}>
      <Header active="earnings" />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
        <Heading level={1} style={{ marginBottom: 16 }}>{tr("earnings")}</Heading>
        {!e ? (
          <Body>Loading…</Body>
        ) : (
          <View style={{ gap: 14 }}>
            <Card style={{ backgroundColor: t.colors.brand.primary, gap: 4 }}>
              <Body size="bodySm" color={t.colors.surface.lavender}>Total earned</Body>
              <Heading level={0} color="#FFFFFF">{e.byCurrency.length ? formatMoney(e.byCurrency[0].amountMinor, e.byCurrency[0].currency) : formatMoney(0, "EUR")}</Heading>
              {e.byCurrency.length > 1 ? <Body color={t.colors.surface.lavender}>{e.byCurrency.slice(1).map((c: any) => formatMoney(c.amountMinor, c.currency)).join(" · ")}</Body> : null}
            </Card>
            <Card style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
              <Ionicons name="bicycle-outline" size={24} color={t.colors.brand.cta} />
              <View style={{ flex: 1 }}>
                <Heading level={2}>{e.legsPaid}</Heading>
                <Body size="bodySm">Legs completed &amp; paid</Body>
              </View>
            </Card>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
