import { Page, Text, View, Document, StyleSheet, Image } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#ffffff',
    padding: 30,
  },
  section: {
    margin: 10,
    padding: 10,
  },
  header: {
    fontSize: 24,
    marginBottom: 20,
    borderBottom: '1px solid #e2e8f0',
    paddingBottom: 10,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  label: {
    width: 100,
    fontWeight: 'bold',
  },
  value: {
    flex: 1,
  },
});

export const CVPDF = ({ formData }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.section}>
        <Text style={styles.header}>Curriculum Vitae</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Name:</Text>
          <Text style={styles.value}>{formData.name}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.value}>{formData.email}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Phone:</Text>
          <Text style={styles.value}>{formData.phone}</Text>
        </View>
        <View style={[styles.section, { marginTop: 20 }]}>
          <Text style={styles.header}>Education</Text>
          <Text>{formData.education}</Text>
        </View>
        <View style={styles.section}>
          <Text style={styles.header}>Experience</Text>
          <Text>{formData.experience}</Text>
        </View>
        <View style={styles.section}>
          <Text style={styles.header}>Skills</Text>
          <Text>{formData.skills}</Text>
        </View>
      </View>
    </Page>
  </Document>
);
