@purchaserequisition
Feature: Purchase Requisition Management

    As a Procurement user
    I want to create a Purchase Requisition
    So that purchase requests can be submitted for approval

    Background:
        Given I navigate to the Orkla USMF dashboard

    Scenario Outline: Create a New Purchase Requisition

        When I click on Procurement and sourcing and goto All purchase requisitions
            | Module                                | Parent                         | Child                           | Menu                      |
            | Procurement and sourcing | Purchase requisitions |                                    | All purchase requisitions |

        Then I should be redirected to the Purchase Requisition page
        And the Purchase Requisition page loads completely

        When I click the New button to create a new Purchase Requisition

        And I fill in the Purchase Requisition details with:
            | Field | Value  |
            | Name  | <Name> |

        Then I click OK to create the Purchase Requisition

        And I save the Purchase Requisition

        Then I verify the Purchase Requisition is created successfully

        Examples:
            | Name     |
            | GKS-1992 |