Feature: User Authentication
  As a user
  I want to log in to the application
  So that I can access the products

  Scenario: Successful login with valid credentials
    Given I navigate to the login page
    When I enter username "rahulshettyacademy"
    And I enter password "learning"
    And I accept the terms and conditions
    And I click the sign in button
    Then I should be redirected to the products page
