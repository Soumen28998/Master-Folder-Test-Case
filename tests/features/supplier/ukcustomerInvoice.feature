@customer-invoicing-uk

Feature: UK Customer Invoicing

    As a Finance and Operations user
    I want to invoice shipped but not invoiced UK sales orders
    So that the customer invoice is created and the invoice document can be previewed and downloaded

    Background:
        Given I navigate to the Orkla OV01 Dashboard

    Scenario: Invoice an UK sales order from Shipped but not invoiced sales orders
        And I click on Sales and Marketing and goto Sales Order and click on All Sales Orders
        Then I should be redirected to the Orkla UAT2 Sales Order page
        And the sales page loads completely
        And the user click and filters the Sales order column with:
            | Field       | Value         |
            | Sales order | <Sales order> |