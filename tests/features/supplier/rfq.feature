@rfq
Feature: Request for Quotation (RFQ) Management

    As a Procurement user
    I want to create a Request for Quotation
    So that vendors can submit quotations for requested items

    Background:
        Given I navigate to the Orkla USMF dashboard

    Scenario Outline: Create a New Request for Quotation

        When I click on Procurement and sourcing and goto All requests for quotations
            | Module                                | Parent                             | Child                               | Menu                           |
            | Procurement and sourcing | Requests for quotations |                                         | All requests for quotations    |

        Then I should be redirected to the Request for Quotation page
        And the Request for Quotation page loads completely

        When I click the New button to create a new Request for Quotation

        And I fill in the Request for Quotation details with:
            | Field     | Value       |
            | Site      | <Site>      |
            | Warehouse | <Warehouse> |

        Then I click OK to create the Request for Quotation

        And I fill in the RFQ line details with:
            | Field       | Value         |
            | Item number | <Item Number> |
            | Quantity    | <Quantity>    |
            | Unit price  | <Unit Price>  |

        Then I save the Request for Quotation

        And I verify the Request for Quotation is created successfully

        Examples:
            | Site | Warehouse | Item Number | Quantity | Unit Price |
            | 3    | 32        | D0003       | 35       | 145        |