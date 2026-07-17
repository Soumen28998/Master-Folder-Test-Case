@salesorder13
Feature: Create UK Sales Agreement

    As a Sales User
    I want to create and process a UK Sales Agreement
    So that the order can be confirmed, picked, and posted successfully

    Background:
        Given I navigate to the Orkla Sales Agreement dashboard

    Scenario Outline: Create and Process Stock Sales Order

        When I open the Sales Agreement page
        And I create a new sales Agreement with:
            | Field                          | Value                            |
            | Customer account               | <CustomerAccount>                |
            | Sales agreement classification | <Sales agreement classification> |
            | Customer reference             | <Customer reference>             |

        And I click on Status button 
            | Field            | Value             |
            | Status | <Status> |

        And I click on Add Line
        And I add a sales Agreement line with:

            | Field            | Value        |
            | Item number      | <ItemNumber> |
            | Ordered quantity | <Quantity>   |
            | Unit price       | <Unit price> |
            | Warehouse              | <Warehouse>              |
            |Expiration date|<Expiration date>|

        And I Save the Agreement
        And I create release order
        And I Successfully Released Sales Agreement

        Examples:

         | Customer account   | Sales agreement classification | Customer reference   |Status | Item number      |Ordered quantity |Unit price |Warehouse |Expiration date|
         | UKCUST0006   | Sales Agreement | TEST Sales Agreement    |Effective | UKREL00022      |500 |6 |LE |12/31/2025 |