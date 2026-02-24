import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

const HomeDashboard = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Welcome 👋</Text>
      <Text style={styles.subHeading}>Choose a Page</Text>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("EmpChkList")}
      >
        <Text style={styles.cardTitle}>Employee Checklist</Text>
        <Text style={styles.cardDesc}>Open Employee Check List Form</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("ImageHandling")}
      >
        <Text style={styles.cardTitle}>Image Handling</Text>
        <Text style={styles.cardDesc}>Upload & Manage Images</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("EmpForm")}
      >
        <Text style={styles.cardTitle}>Employee Form</Text>
        <Text style={styles.cardDesc}>Open Employee Form</Text>
      </TouchableOpacity>


      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("RadioButtonForm")}
      >
        <Text style={styles.cardTitle}>Radio Button</Text>
        <Text style={styles.cardDesc}>Open Radio Button Form</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("FlatListForm")}
      >
        <Text style={styles.cardTitle}>Flat List</Text>
        <Text style={styles.cardDesc}>Open Flat List Form</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default HomeDashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6f8",
    padding: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 5,
  },
  subHeading: {
    fontSize: 16,
    color: "gray",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  cardDesc: {
    color: "gray",
    marginTop: 5,
  },
});