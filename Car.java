public class Car {
    private String model;  // private attribute for model

    // Getter method for model
    public String getModel() {
        return model;
    }

    // Setter method for model
    public void setModel(String model) {
        this.model = model;
    }

    public static void main(String[] args) {
        Car myCar = new Car();  // Create a new Car object
        myCar.setModel("Toyota");  // Set the model to Toyota
        System.out.println("Car model: " + myCar.getModel());  // Print the car model
    }
}

