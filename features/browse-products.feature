Feature: Browse Products
  As a customer
  I want to browse available products
  So that I can view product details

  Scenario: View products page after login
    Given I navigate to the login page
    When I enter username "rahulshettyacademy"
    And I enter password "learning"
    And I accept the terms and conditions
    And I click the sign in button
    Then I should be redirected to the products page
    And the products page should display products
