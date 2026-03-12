/**
 * UROVIA Advice Engine
 * Rule-based health screening advice generator.
 *
 * DISCLAIMER: This system is intended for preventive screening only
 * and does not provide medical diagnosis.
 */

/**
 * Determine health status from sensor readings.
 */
function determineStatus({ ph, turbidity, temperature, color }) {
  let score = 0;

  // pH analysis (normal urine pH: 4.5–8.0, ideal: 6.0–7.5)
  if (ph < 4.5 || ph > 8.0) score += 3;
  else if (ph < 5.5 || ph > 7.5) score += 1;

  // Turbidity analysis (lower is clearer; normal < 500 NTU)
  if (turbidity > 800) score += 3;
  else if (turbidity > 500) score += 1;

  // Temperature analysis (normal: 35–37.5°C)
  if (temperature < 34 || temperature > 38) score += 2;
  else if (temperature < 35 || temperature > 37.5) score += 1;

  // Color analysis
  const abnormalColors = ['brown', 'red', 'orange'];
  const cautionColors = ['amber', 'dark_yellow'];
  if (abnormalColors.includes(color)) score += 3;
  else if (cautionColors.includes(color)) score += 1;

  if (score >= 5) return 'Refer';
  if (score >= 2) return 'Caution';
  return 'Normal';
}

/**
 * Generate health advice based on test results.
 */
function generateAdvice({ ph, turbidity, temperature, color, status }) {
  const advice = [];

  // pH-based advice
  if (ph < 5.5) {
    advice.push('Your urine pH is acidic. Consider increasing your intake of fruits and vegetables.');
  } else if (ph > 7.5) {
    advice.push('Your urine pH is alkaline. This could be related to diet or hydration. Monitor this value.');
  } else {
    advice.push('Your urine pH is within the normal range. Keep maintaining a balanced diet.');
  }

  // Turbidity-based advice
  if (turbidity > 800) {
    advice.push('High turbidity detected. This may indicate dehydration or an underlying condition. Drink more water and consult a healthcare provider if this persists.');
  } else if (turbidity > 500) {
    advice.push('Slightly elevated turbidity. Increase your water intake and monitor over the next few days.');
  } else {
    advice.push('Turbidity levels are normal, indicating good hydration.');
  }

  // Temperature advice
  if (temperature > 37.5) {
    advice.push('Elevated sample temperature. Ensure the test is taken at room conditions for accurate readings.');
  }

  // Color-based advice
  const colorAdvice = {
    clear: 'Very clear urine may indicate overhydration. Moderate water intake slightly.',
    light_yellow: 'Light yellow urine indicates good hydration. Keep it up!',
    yellow: 'Normal urine color. Maintain your current fluid intake.',
    dark_yellow: 'Dark yellow urine suggests you need to drink more water.',
    amber: 'Amber-colored urine indicates dehydration. Increase water intake immediately.',
    brown: 'Brown urine can be a sign of severe dehydration or other conditions. Please consult a doctor.',
    red: 'Red-tinted urine warrants immediate medical attention. Please consult a healthcare provider.',
    orange: 'Orange urine may be related to diet or medication. If persistent, consult a healthcare provider.'
  };
  if (colorAdvice[color]) {
    advice.push(colorAdvice[color]);
  }

  // Status-based general advice
  if (status === 'Refer') {
    advice.push('⚠️ Multiple indicators suggest you should consult a healthcare professional for further evaluation.');
    advice.push('Reduce salt intake and avoid processed foods until medical consultation.');
  } else if (status === 'Caution') {
    advice.push('Some values are slightly outside the optimal range. Monitor your symptoms and retest in a few days.');
    advice.push('Maintain regular hydration – aim for 8 glasses of water daily.');
  } else {
    advice.push('All indicators look good! Continue your healthy habits.');
  }

  return advice;
}

module.exports = { determineStatus, generateAdvice };
