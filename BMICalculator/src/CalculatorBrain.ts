export class CalculatorBrain {
  private bmi: number;

  constructor(private height: number, private weight: number) {
    this.bmi = weight / Math.pow(height / 100, 2);
  }

  calculateBMI(): string {
    return this.bmi.toFixed(1);
  }

  getResult(): string {
    if (this.bmi >= 25) {
      return 'OVERWEIGHT';
    } else if (this.bmi > 18.5) {
      return 'NORMAL';
    } else {
      return 'UNDERWEIGHT';
    }
  }

  getInterpretation(): string {
    if (this.bmi >= 25) {
      return 'Bạn nên tập thể dục thường xuyên và chú ý chế độ ăn uống.';
    } else if (this.bmi > 18.5) {
      return 'Bạn có chỉ số BMI bình thường. Hãy tiếp tục duy trì lối sống lành mạnh.';
    } else {
      return 'Bạn nên ăn uống đầy đủ và duy trì chế độ dinh dưỡng hợp lý.';
    }
  }
}
