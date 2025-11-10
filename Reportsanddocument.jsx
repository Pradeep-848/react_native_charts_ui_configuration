import React, { useState, useRef, useEffect } from "react";
import {
  View,
  ScrollView,
  TouchableOpacity,
  Animated,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";
import { Text, Card, Button } from "react-native-paper";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { useTheme } from "../../Context/ThemeContext";
import { GlobalStyles } from "../../Styles/styles";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Header from "../../Components/Header";
import BackgroundGradient from "../../Components/BackgroundGradient";
import DataTableComponent from "../../Components/DataTableComponent";
import {
  LineChart,
  BarChart,
  PieChart,
} from "react-native-gifted-charts";

// Enable LayoutAnimation on Android
if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

// ---------- Population Pyramid Data ----------
const PopulationPyramid = ({ colors, mode }) => {
  const pyramidData = mode === "daily"
    ? [
      { left: 15, right: 18, label: "0-2h" },
      { left: 25, right: 22, label: "2-4h" },
      { left: 35, right: 30, label: "4-6h" },
      { left: 45, right: 40, label: "6-8h" },
      { left: 30, right: 35, label: "8-10h" },
      { left: 20, right: 25, label: "10-12h" },
    ]
    : [
      { left: 60, right: 65, label: "Week 1" },
      { left: 75, right: 70, label: "Week 2" },
      { left: 85, right: 80, label: "Week 3" },
      { left: 90, right: 95, label: "Week 4" },
    ];

  const maxValue = 100;

  return (
    <View style={{ paddingVertical: 10 }}>
      <Text style={{ color: colors.text, fontWeight: "bold", fontSize: 14, marginBottom: 15, textAlign: "center" }}>
        {mode === "daily" ? "Hourly Distribution" : "Weekly Distribution"}
      </Text>
      {pyramidData.map((item, index) => (
        <View key={index} style={{ marginBottom: 8 }}>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center" }}>
            {/* Left Bar */}
            <View style={{ flex: 1, alignItems: "flex-end", paddingRight: 8 }}>
              <View
                style={{
                  width: `${(item.left / maxValue) * 100}%`,
                  height: 28,
                  backgroundColor: "#3B82F6",
                  borderTopLeftRadius: 6,
                  borderBottomLeftRadius: 6,
                  justifyContent: "center",
                  paddingRight: 8,
                }}
              >
                <Text style={{ color: "#fff", fontSize: 11, fontWeight: "600", textAlign: "right" }}>
                  {item.left}
                </Text>
              </View>
            </View>

            {/* Center Label */}
            <Text style={{ color: colors.text, fontSize: 12, fontWeight: "600", width: 60, textAlign: "center" }}>
              {item.label}
            </Text>

            {/* Right Bar */}
            <View style={{ flex: 1, alignItems: "flex-start", paddingLeft: 8 }}>
              <View
                style={{
                  width: `${(item.right / maxValue) * 100}%`,
                  height: 28,
                  backgroundColor: "#22C55E",
                  borderTopRightRadius: 6,
                  borderBottomRightRadius: 6,
                  justifyContent: "center",
                  paddingLeft: 8,
                }}
              >
                <Text style={{ color: "#fff", fontSize: 11, fontWeight: "600", textAlign: "left" }}>
                  {item.right}
                </Text>
              </View>
            </View>
          </View>
        </View>
      ))}

      {/* Legend */}
      <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 15, gap: 20 }}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <View style={{ width: 12, height: 12, backgroundColor: "#3B82F6", borderRadius: 2, marginRight: 6 }} />
          <Text style={{ color: colors.text, fontSize: 12 }}>Inbound</Text>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <View style={{ width: 12, height: 12, backgroundColor: "#22C55E", borderRadius: 2, marginRight: 6 }} />
          <Text style={{ color: colors.text, fontSize: 12 }}>Outbound</Text>
        </View>
      </View>
    </View>
  );
};

// ---------- Chart Section ----------
const ReportsChartSection = ({ colors, mode }) => {
  const [chartType, setChartType] = useState("line");
  const [dropdownVisible, setDropdownVisible] = useState(false);

  // Different data for daily and monthly
  const chartData =
    mode === "daily"
      ? [
        { value: 20, label: "Mon" },
        { value: 35, label: "Tue" },
        { value: 25, label: "Wed" },
        { value: 45, label: "Thu" },
        { value: 40, label: "Fri" },
        { value: 50, label: "Sat" },
        { value: 30, label: "Sun" },
      ]
      : [
        { value: 60, label: "Jan" },
        { value: 80, label: "Feb" },
        { value: 70, label: "Mar" },
        { value: 90, label: "Apr" },
        { value: 85, label: "May" },
        { value: 100, label: "Jun" },
        { value: 75, label: "Jul" },
        { value: 95, label: "Aug" },
      ];

  const pieData =
    mode === "daily"
      ? [
        { value: 40, color: colors.primary, text: "Stock" },
        { value: 30, color: colors.success, text: "Vehicle" },
        { value: 30, color: colors.error, text: "Pending" },
      ]
      : [
        { value: 50, color: colors.primary, text: "Stock" },
        { value: 25, color: colors.success, text: "Vehicle" },
        { value: 25, color: colors.error, text: "Pending" },
      ];

  const renderChart = () => {
    switch (chartType) {
      case "bar":
        return (
          <BarChart
            data={chartData}
            barWidth={32}
            frontColor="#3B82F6"
            gradientColor="#8B5CF6"
            isAnimated
            animationDuration={1000}
            yAxisThickness={1}
            yAxisColor={colors.outline}
            xAxisThickness={1}
            xAxisColor={colors.outline}
            spacing={28}
            noOfSections={5}
            maxValue={120}
            roundedTop
            roundedBottom
            labelTextStyle={{ color: colors.text, fontSize: 11, fontWeight: "500" }}
            yAxisTextStyle={{ color: colors.text, fontSize: 10 }}
            showGradient
            barBorderRadius={8}
          />
        );
      case "pie":
        return (
          <View style={{ alignItems: "center" }}>
            <PieChart
              data={pieData}
              donut
              showText
              textSize={14}
              radius={105}
              innerRadius={20}
              textColor="#fff"
              focusOnPress
              showTextBackground
              textBackgroundRadius={24}
              sectionAutoFocus
              innerCircleColor={colors.card}
              isAnimated
              animationDuration={1000}
              fontWeight="bold"
              fontStyle="italic"
              centerLabelComponent={() => (
                <View style={{ alignItems: "center" }}>
                  <Text style={{ fontSize: 22, fontWeight: "bold", color: colors.text }}>
                    100%
                  </Text>
                  <Text style={{ fontSize: 13, color: colors.text, fontStyle: "italic" }}>Total</Text>
                </View>
              )}
            />
            <View style={{ flexDirection: "row", marginTop: 20, flexWrap: "wrap", justifyContent: "center" }}>
              {pieData.map((item, index) => (
                <View key={index} style={{ flexDirection: "row", alignItems: "center", marginHorizontal: 12, marginVertical: 5 }}>
                  <View style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: item.color, marginRight: 8 }} />
                  <Text style={{ color: colors.text, fontSize: 13, fontWeight: "600" }}>{item.text}: {item.value}%</Text>
                </View>
              ))}
            </View>
          </View>
        );
      case "pyramid":
        return <PopulationPyramid colors={colors} mode={mode} />;
      default:
        return (
          <LineChart
            data={chartData}
            thickness={3}
            color="#3B82F6"
            areaChart
            curved
            startFillColor="#3B82F6"
            endFillColor="#3B82F600"
            startOpacity={0.5}
            endOpacity={0.1}
            isAnimated
            animationDuration={1200}
            yAxisThickness={1}
            yAxisColor={colors.outline}
            xAxisThickness={1}
            xAxisColor={colors.outline}
            xAxisLabelTextStyle={{ color: colors.text, fontSize: 11, fontWeight: "500" }}
            yAxisTextStyle={{ color: colors.text, fontSize: 10 }}
            dataPointsColor="#3B82F6"
            dataPointsRadius={6}
            dataPointsWidth={3}
            showVerticalLines
            verticalLinesColor={colors.outline + "30"}
            spacing={42}
            noOfSections={5}
            maxValue={120}
            rulesColor={colors.outline + "40"}
            rulesType="solid"
          />
        );
    }
  };

  return (
    <Card
      style={{
        marginTop: 20,
        padding: 16,
        backgroundColor: colors.card,
        borderRadius: 12,
        elevation: 4,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      }}
    >
      {/* Header with dropdown */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Icon name="chart-line" size={24} color={colors.primary} style={{ marginRight: 8 }} />
          <Text style={{ color: colors.text, fontWeight: "bold", fontSize: 18 }}>
            {mode === "daily" ? "Daily Trends" : "Monthly Trends"}
          </Text>
        </View>

        {/* Dropdown Button */}
        <TouchableOpacity
          onPress={() => setDropdownVisible(!dropdownVisible)}
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingVertical: 8,
            paddingHorizontal: 12,
            borderRadius: 8,
            backgroundColor: colors.primary + "15",
            borderWidth: 1,
            borderColor: colors.primary + "30",
          }}
        >
          <Icon name={
            chartType === "line" ? "chart-line" :
              chartType === "bar" ? "chart-bar" :
                chartType === "pyramid" ? "chart-pyramid" :
                  "chart-donut"
          } size={20} color={colors.primary} />
          <Icon name="chevron-down" size={18} color={colors.primary} style={{ marginLeft: 4 }} />
        </TouchableOpacity>
      </View>

      {/* Dropdown Options */}
      {dropdownVisible && (
        <View
          style={{
            position: "absolute",
            right: 16,
            top: 65,
            backgroundColor: colors.surface,
            borderRadius: 12,
            elevation: 8,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 6,
            zIndex: 1000,
            minWidth: 170,
            borderWidth: 1,
            borderColor: colors.outline + "30",
          }}
        >
          <TouchableOpacity
            onPress={() => {
              setChartType("line");
              setDropdownVisible(false);
            }}
            style={{
              padding: 14,
              borderBottomWidth: 1,
              borderBottomColor: colors.outline + "20",
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Icon name="chart-line" size={20} color={colors.primary} style={{ marginRight: 10 }} />
            <Text style={{ color: colors.text, fontSize: 14, fontWeight: "500" }}>Line Chart</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setChartType("bar");
              setDropdownVisible(false);
            }}
            style={{
              padding: 14,
              borderBottomWidth: 1,
              borderBottomColor: colors.outline + "20",
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Icon name="chart-bar" size={20} color={colors.success} style={{ marginRight: 10 }} />
            <Text style={{ color: colors.text, fontSize: 14, fontWeight: "500" }}>Bar Chart</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setChartType("pie");
              setDropdownVisible(false);
            }}
            style={{
              padding: 14,
              borderBottomWidth: 1,
              borderBottomColor: colors.outline + "20",
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Icon name="chart-donut" size={20} color={colors.error} style={{ marginRight: 10 }} />
            <Text style={{ color: colors.text, fontSize: 14, fontWeight: "500" }}>Pie Chart</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setChartType("pyramid");
              setDropdownVisible(false);
            }}
            style={{
              padding: 14,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Icon name="chart-pyramid" size={20} color="#F59E0B" style={{ marginRight: 10 }} />
            <Text style={{ color: colors.text, fontSize: 14, fontWeight: "500" }}>Pyramid Chart</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Render selected chart */}
      <View style={{ alignItems: "center", marginTop: 10, paddingVertical: 10 }}>
        {renderChart()}
      </View>
    </Card>
  );
};

// ---------- DashboardCard ----------
const DashboardCard = ({
  iconName,
  value,
  label,
  iconColor,
  globalStyles,
  colors,
  onPress,
}) => (
  <TouchableOpacity style={[globalStyles.flex_1]} onPress={onPress}>
    <Card style={[globalStyles.globalCard, globalStyles.flex]}>
      <Card.Content style={globalStyles.p_10}>
        <View style={globalStyles.twoInputContainer}>
          <View
            style={[
              globalStyles.flexDirection,
              globalStyles.alignItems,
              globalStyles.mb_10,
            ]}
          >
            <Icon name={iconName} size={24} color={iconColor || colors.primary} />
            <Text style={[globalStyles.subtitle_1, { color: colors.text }]}>
              {value}
            </Text>
          </View>
        </View>
        <Text style={[globalStyles.subtitle_4, { color: colors.text }]}>
          {label}
        </Text>
      </Card.Content>
    </Card>
  </TouchableOpacity>
);

// ---------- Main Screen ----------
const ReportsDashboardScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const colors = theme.colors;
  const globalStyles = GlobalStyles(colors);
  const [mode, setMode] = useState("daily");
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const dailyTable = [
    { metric: "Stock Movement", value: "18 Tons", updatedBy: "Ramesh" },
    { metric: "Active Vehicles", value: "5", updatedBy: "Suresh" },
    { metric: "Pending Tasks", value: "2", updatedBy: "Kumar" },
  ];

  const monthlyTable = [
    { metric: "Stock Movement", value: "220 Tons", updatedBy: "Ramesh" },
    { metric: "Active Vehicles", value: "8", updatedBy: "Suresh" },
    { metric: "Pending Tasks", value: "3", updatedBy: "Kumar" },
  ];

  const columns = [
    { title: "Metric", key: "metric", width: 150 },
    { title: "Value", key: "value", width: 100 },
    { title: "Updated By", key: "updatedBy", width: 120 },
  ];

  const activeTable = mode === "daily" ? dailyTable : monthlyTable;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 140,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 180,
        useNativeDriver: true,
      }),
    ]).start();
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  }, [mode]);

  return (
    <BackgroundGradient>
      <View style={[globalStyles.pageContainer, { paddingTop: insets.top }]}>
        <Header title="Reports" />

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            globalStyles.p_10,
            { paddingBottom: insets.bottom + 50 },
          ]}
        >
          {/* Toggle Buttons */}
          <View style={[globalStyles.twoInputContainer1]}>
            <Button
              mode={mode === "daily" ? "contained" : "outlined"}
              onPress={() => setMode("daily")}
              style={[
                globalStyles.flex_1,
                globalStyles.mr_10,
                mode === "daily" ? { backgroundColor: colors.primary } : {},
              ]}
              labelStyle={[
                globalStyles.subtitle_3,
                { color: mode === "daily" ? "#fff" : colors.text },
              ]}
            >
              Daily
            </Button>

            <Button
              mode={mode === "monthly" ? "contained" : "outlined"}
              onPress={() => setMode("monthly")}
              style={[
                globalStyles.flex_1,
                globalStyles.ml_5,
                mode === "monthly" ? { backgroundColor: colors.primary } : {},
              ]}
              labelStyle={[
                globalStyles.subtitle_3,
                { color: mode === "monthly" ? "#fff" : colors.text },
              ]}
            >
              Monthly
            </Button>
          </View>

          <Animated.View style={{ opacity: fadeAnim }}>
            {/* Dashboard Cards */}
            {/* <Text
              style={[
                globalStyles.subtitle_2,
                globalStyles.mb_10,
                { color: colors.primary },
              ]}
            >
              Dashboard Overview
            </Text> */}

            <View
              style={[globalStyles.twoInputContainer1, globalStyles.mb_10]}
            >
              <DashboardCard
                iconName="currency-usd"
                value={mode === "daily" ? "18 Tons" : "220 Tons"}
                label="Stock Level"
                iconColor="#3498db"
                globalStyles={globalStyles}
                colors={colors}
                onPress={() => navigation.navigate("ReportTaskViewScreen")}
              />
              <DashboardCard
                iconName="truck-outline"
                value={mode === "daily" ? "5 on site" : "8 on site"}
                label="Active Vehicles"
                iconColor="#2ecc71"
                globalStyles={globalStyles}
                colors={colors}
                onPress={() => navigation.navigate("ReportTaskViewScreen")}
              />
            </View>

            <View
              style={[globalStyles.twoInputContainer1, globalStyles.mb_10]}
            >
              <DashboardCard
                iconName="truck-delivery"
                value={mode === "daily" ? "12 hrs" : "15 hrs"}
                label="Transit Time"
                iconColor="#1abc9c"
                globalStyles={globalStyles}
                colors={colors}
                onPress={() => navigation.navigate("ReportTaskViewScreen")}
              />
              <DashboardCard
                iconName="clipboard-list-outline"
                value={mode === "daily" ? "2" : "3"}
                label="Pending Tasks"
                iconColor="#e74c3c"
                globalStyles={globalStyles}
                colors={colors}
                onPress={() => navigation.navigate("ReportTaskViewScreen")}
              />
            </View>

            {/* Table Section */}
            {/* <Card style={[globalStyles.globalCard, globalStyles.p_10]}>
              <Text style={[globalStyles.subtitle_2, { color: colors.text }]}>
                {mode === "daily" ? "Today's Summary" : "Monthly Summary"}
              </Text>
              <DataTableComponent
                data={activeTable}
                columns={columns}
                striped={true}
                showHorizontalScroll={true}
              />
            </Card> */}

            {/* Chart Section */}
            <ReportsChartSection colors={colors} mode={mode} />
          </Animated.View>
        </ScrollView>
      </View>
    </BackgroundGradient>
  );
};

export default ReportsDashboardScreen;