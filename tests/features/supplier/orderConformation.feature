@orderconformation
Feature: Add Comments to Order Confirmation and Invoice

    As a Sales Management User
    I want to add comments to an existing Sales Order
    So that the comments appear on the Order Confirmation and Invoice

    Background:
        Given I navigate to the Orkla BDL dashboard

    Scenario Outline: Add Comments to Order Confirmation and Invoice

        And I click on Sales and Marketing and goto Sales Order and click on All Sales Orders
        Then I should be redirected to the Orkla UAT2 Sales Order page
        And the sales page loads completely

        When I filter the Sales Order and click apply
            | Field        | Value            |
            | Sales Order  | <Sales Order>    |

        And I click on Manage
        And I click on Intercompany sales order

        And I click on the first Sales Order

        And I click New Note

        And I fill the Note Details with:
            | Field       | Value           |
            | Description | <Description>   |
            | Notes       | <Notes>         |
            | Restriction | <Restriction>   |

        And I save the Note
        And Click on Original sales order under manage section
        And Click on Confirm sales order
        And Click ok

    Examples:
        | Sales Order | Description   | Notes                    | Restriction |
        | SO-2402828  | Empty Pallets | 2 Pallets*17KG = 34KG    | External    |