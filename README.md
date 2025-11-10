# 📊 React Native Charts Setup Guide

## 📋 Prerequisites

Make sure you have a React Native project initialized before proceeding.

---

## 🚀 Installation Steps

### 1️⃣ Install Required Dependencies

First, install the chart libraries and their dependencies:

```bash
npm install react-native-gifted-charts react-native-linear-gradient react-native-svg
```

### 2️⃣ Install SVG Transformer (Compulsory)

This is **required** for the charts to work properly:

```bash
npm install react-native-svg-transformer --save-dev
```

### 3️⃣ Clean and Build Android

Navigate to the android directory and clean the build:

```bash
cd android
gradlew clean
cd ..
```

### 4️⃣ Run the Application

Build and run your application:

```bash
npx react-native run-android
```

---

## 🎨 Using the Charts

After successful build, you can now use the following chart types in your components:

### Available Chart Types

- **📈 Line Chart** - Perfect for trend analysis
- **📊 Bar Chart** - Great for comparisons
- **🥧 Pie Chart** - Ideal for showing proportions
- **🔺 Pyramid Chart** - Best for distribution data

### Example Usage

```javascript
import { LineChart, BarChart, PieChart } from 'react-native-gifted-charts';

// Use in your component
<LineChart
  data={chartData}
  curved
  color="#3B82F6"
  thickness={3}
  isAnimated
  animationDuration={1200}
/>
```

---

## 📝 Notes

- Make sure all packages are installed before building
- Clean build is recommended after installing new native dependencies
- SVG transformer is **mandatory** for charts to render properly
- Check your `metro.config.js` if you face any SVG related issues

---

## 🐛 Troubleshooting

If you encounter issues:

1. **Clear cache**: `npx react-native start --reset-cache`
2. **Reinstall node_modules**: `rm -rf node_modules && npm install`
3. **Clean Android build**: `cd android && ./gradlew clean && cd ..`
4. **Rebuild**: `npx react-native run-android`

---

## 📚 Documentation

For more details on chart customization, visit:
- [React Native Gifted Charts](https://github.com/Abhinandan-Kushwaha/react-native-gifted-charts)
- [React Native SVG](https://github.com/software-mansion/react-native-svg)

---

## ✅ You're All Set!

Your charts are now ready to use. Import them wherever you need and start visualizing your data! 🎉
