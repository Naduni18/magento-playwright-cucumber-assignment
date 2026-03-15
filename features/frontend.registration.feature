Feature: User registration and login

  Scenario: Register a new user and login again
    Given I open the Magento frontend
    When I register a new user
    Then I should see registration success
    When I logout from the frontend
    And I login again with the registered user
    Then I should see the customer dashboard